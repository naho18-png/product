const foodData = [
    {
        name: "김치찌개",
        description: "매콤하고 칼칼한 국물에 돼지고기와 김치가 어우러진 한국인의 소울푸드입니다.",
        imageUrl: "https://images.unsplash.com/photo-1604108239045-a3419617e9a8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "비빔밥",
        description: "다양한 나물과 고기, 계란을 고추장에 비벼 먹는 영양 만점 한 그릇 음식입니다.",
        imageUrl: "https://images.unsplash.com/photo-1596239124412-a7215f7f2b2b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "불고기",
        description: "달콤한 간장 양념에 재운 소고기를 구워 먹는, 남녀노소 모두가 좋아하는 메뉴입니다.",
        imageUrl: "https://images.unsplash.com/photo-1628345173333-a01c6d268524?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "잡채",
        description: "탱글한 당면과 다채로운 채소, 고기가 어우러진 잔칫상 단골 메뉴입니다.",
        imageUrl: "https://images.unsplash.com/photo-1642352822114-b12360565578?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "떡볶이",
        description: "쫄깃한 떡과 매콤달콤한 양념의 조화! 최고의 길거리 간식입니다.",
        imageUrl: "https://images.unsplash.com/photo-1576402632287-9b4f7ae2d1e4?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "된장찌개",
        description: "구수한 된장을 베이스로 끓여낸, 언제 먹어도 질리지 않는 집밥의 대표주자입니다.",
        imageUrl: "https://images.unsplash.com/photo-1551801402-5367a708d7a1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "삼겹살 구이",
        description: "지글지글 불판 위에서 구워 쌈장, 채소와 함께 즐기는 환상의 조합입니다.",
        imageUrl: "https://images.unsplash.com/photo-1612719427613-63633750867a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

const foodImageElem = document.getElementById("food-image");
const foodNameElem = document.getElementById("food-name");
const foodDescriptionElem = document.getElementById("food-description");
const recommendBtn = document.getElementById("recommend-btn");

let lastFoodIndex = -1;

function recommendFood() {
    let randomIndex;
    // 이전에 추천된 음식과 다른 음식을 추천하기 위해 다시 뽑습니다.
    do {
        randomIndex = Math.floor(Math.random() * foodData.length);
    } while (foodData.length > 1 && randomIndex === lastFoodIndex);
    
    lastFoodIndex = randomIndex;
    const food = foodData[randomIndex];

    foodImageElem.src = food.imageUrl;
    foodImageElem.alt = food.name;
    foodNameElem.textContent = food.name;
    foodDescriptionElem.textContent = food.description;
}

// 버튼 클릭 시 음식 추천
recommendBtn.addEventListener("click", recommendFood);

// 페이지 로드 시 첫 음식 추천
document.addEventListener("DOMContentLoaded", recommendFood);
