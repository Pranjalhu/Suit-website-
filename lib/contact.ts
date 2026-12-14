import { STORE } from "./data";
export const contactLine = `WhatsApp/phone ${STORE.phone}` + (STORE.email ? `, email ${STORE.email}` : "") + (STORE.address ? `, address: ${STORE.address}` : "");
export const CITY = STORE.city || "the city of our registered business address";
