export const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "₫";
export const tel = (s: string) => "tel:" + s.replace(/\D/g, "");
export const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
export const viDate = (d: string) => d.split("-").reverse().join("/");
