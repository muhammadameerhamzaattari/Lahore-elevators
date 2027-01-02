"use client";
import { createContext, useContext } from "react";
const Ctx = createContext({ settings: {}, elevators: [] });
export const SettingsProvider = ({ value, children }) => <Ctx.Provider value={value}>{children}</Ctx.Provider>;
export const useSettings = () => useContext(Ctx);
