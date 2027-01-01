"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { ShopData } from "@/lib/data";

const C = createContext<ShopData | null>(null);
export const useShop = () => useContext(C)!;
export const ShopProvider = ({ data, children }: { data: ShopData; children: ReactNode }) => <C.Provider value={data}>{children}</C.Provider>;
