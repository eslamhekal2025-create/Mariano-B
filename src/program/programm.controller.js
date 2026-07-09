import { Program } from "../../models/programm.model.js";

// ✅ Helper Functions
const getRoomTypeLabel = (roomType) => ({
  single: "مفرد", double: "ثنائي", triple: "ثلاثي", quad: "رباعي"
}[roomType] || roomType);

const getClassTypeLabel = (classType) => ({
  economy: "اقتصادي", business: "بيزنس", premium: "بريميوم"
}[classType] || classType);

// ✅ 1. CREATE PROGRAM
export const createProgram = async (req, res) => {
  try {
    const {
      title, type, roomType, classType, price, duration, hotel,
      whatsapp, whatsappButtonText, highlights, isFeatured
    } = req.body;

    // ✅ Parse highlights
    let parsedHighlights = { title: 'مميزات البرنامج', items: [] };
    if (highlights) {
      try {
        parsedHighlights = JSON.parse(highlights);
      } catch (e) {
        parsedHighlights.items = [];
      }
    }

    // ✅ Price validation
    const numPrice = Number(price);
    if (isNaN(numPrice) || numPrice <= 0) {
      return res.status(400).json({
        success: false,
        message: 'السعر مطلوب ويجب أن يكون رقم موجب'
      });
    }

    const programData = {
      title: title?.trim() || '',
      type: type || 'umrah',
      roomType: roomType || 'triple',
      classType: classType || 'economy',
      price: numPrice,
      duration: duration?.trim() || '',
      hotel: hotel?.trim() || '',
      whatsapp: whatsapp || '',
      whatsappButtonText: whatsappButtonText || 'تواصل واتساب',
      isFeatured: isFeatured === 'true' || isFeatured === true || false,
      images: req.files?.map(file => file.path) || [],
      image: req.files?.[0]?.path || '',
      highlights: parsedHighlights
    };

    const program = await Program.create(programData);

    res.status(201).json({
      success: true,
      message: '✅ تم إنشاء البرنامج بنجاح',
      data: program
    });
  } catch (error) {
    console.error('Create Program Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في الخادم'
    });
  }
};

// ✅ 2. GET ALL PROGRAMS
export const getPrograms = async (req, res) => {
  try {
    const { type, roomType, classType, featured, priceRange, search, page = 1, limit = 12, sort = "-createdAt" } = req.query;

    let query = {};
    if (type) query.type = type;
    if (roomType) query.roomType = roomType;
    if (classType) query.classType = classType;
    if (featured === "true") query.isFeatured = true;

    if (priceRange) {
      const [min, max] = priceRange.split("-").map(Number);
      query.price = { $gte: min || 0, $lte: max || 999999 };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { hotel: { $regex: search, $options: "i" } }
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Program.countDocuments(query);

    const programs = await Program.find(query)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .lean();

    const programsWithLabels = programs.map(p => ({
      ...p,
      roomTypeLabel: getRoomTypeLabel(p.roomType),
      classTypeLabel: getClassTypeLabel(p.classType)
    }));

    res.status(200).json({
      success: true,
      count: programs.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: programsWithLabels
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ 3. GET SINGLE PROGRAM
export const getProgram = async (req, res) => {
  try {
    const program = await Program.findById(req.params.id).lean();
    if (!program) {
      return res.status(404).json({ success: false, message: "برنامج غير موجود" });
    }

    res.json({
      success: true,
      data: {
        ...program,
        roomTypeLabel: getRoomTypeLabel(program.roomType),
        classTypeLabel: getClassTypeLabel(program.classType)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ 4. GET FILTERS
export const getFilters = async (req, res) => {
  try {
    const filters = await Program.aggregate([
      {
        $group: {
          _id: null,
          roomTypes: { $addToSet: "$roomType" },
          classTypes: { $addToSet: "$classType" },
          types: { $addToSet: "$type" },
          hotels: { $addToSet: "$hotel" }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        roomTypes: filters[0]?.roomTypes || [],
        classTypes: filters[0]?.classTypes || [],
        types: filters[0]?.types || [],
        hotels: filters[0]?.hotels || []
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};