import { ticketModel } from "../../models/tickets.model.js";

export const addTickets = async (req, res) => {
  try {
    const {
      pnr,
      customerName,
      customerType,
      airline,
      executionPlace,

      adults,
      children,
      infants,

      actualAdultPrice,
      clientAdultPrice,

      actualChildPrice,
      clientChildPrice,

      actualInfantPrice,
      clientInfantPrice,
    } = req.body;

    // تحويل أرقام
    const a = Number(adults);
    const c = Number(children);
    const i = Number(infants);

    const aAP = Number(actualAdultPrice);
    const aCP = Number(clientAdultPrice);

    const cAP = Number(actualChildPrice);
    const cCP = Number(clientChildPrice);

    const iAP = Number(actualInfantPrice);
    const iCP = Number(clientInfantPrice);

    const totalActualPrice =
      (aAP * a) +
      (cAP * c) +
      (iAP * i);

    const totalClientPrice =
      (aCP * a) +
      (cCP * c) +
      (iCP * i);

    const totalPassengers = a + c + i;

    const profit = totalClientPrice - totalActualPrice;

    const commission = profit * 0.1;

    const ticket = await ticketModel.create({
      pnr,
      customerName,
      customerType,
      airline,
      executionPlace,

      adults: a,
      children: c,
      infants: i,

      actualAdultPrice: aAP,
      clientAdultPrice: aCP,

      actualChildPrice: cAP,
      clientChildPrice: cCP,

      actualInfantPrice: iAP,
      clientInfantPrice: iCP,

      totalPassengers,
      totalActualPrice,
      totalClientPrice,
      profit,
      commission,

      user: req.userId,
    });

    res.status(201).json({
      success: true,
      message: "Ticket added successfully",
      ticket,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getMyTickets = async (req, res) => {
  try {
    const tickets = await ticketModel.find({
      user: req.userId,
    });

    res.status(200).json({
      success: true,
      tickets,
      
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const deleteAllTickets = async (req, res) =>{
  try {
    await ticketModel.deleteMany()
    res.status(200).json({message:"all tickets is bye"})
    }  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


export const deleteTicket = async (req, res)=>{
try {
  const {id}=req.body
  await ticketModel.findByIdAndDelete(id)
  res.status(200).json({message:"ticket is deleted ",success:true})
}  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}