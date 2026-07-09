import express from "express";
import {
  addTickets,
  deleteAllTickets,
  deleteTicket,
  getMyTickets,
} from "./Tickets.controller.js";
import { authMiddleware } from '../MiddleWare/MiddleWare.js';
const TicketRouter = express.Router();

TicketRouter.post("/addTickets",authMiddleware, addTickets);
TicketRouter.get("/getMyTickets",authMiddleware, getMyTickets);
TicketRouter.delete("/deleteAllTickets", deleteAllTickets);
TicketRouter.delete("/deleteTicket", deleteTicket);

export default TicketRouter;