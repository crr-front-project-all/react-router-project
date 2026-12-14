// 카페 앱에서 쓰는 타입을 한곳에 모아 둬요

// 메뉴 하나의 모양
export type Menu = {
    id: number;
    name: string;
    category: string; // 3번에서 더 좁혀요
    price: number;
    emoji: string;
    color: string;
    desc: string;
};

export type Category = "커피" | "차·라테" | "에이드·스무디" | "디저트"; // ✅ ①

// 탭에는 "전체"가 하나 더 있어요
export type Tab = "전체" | Category; // ✅ ②