import { useState } from "react";

// VideoCard 컴포넌트: 개별 영상 카드 표시
function VideoCard({ title, channel, views }) {
  // likes와 clicks 상태 관리: 좋아요 수와 클릭 수를 추적
  const [likes, setLikes] = useState(0); // 좋아요 수 초기값 0
  const [clicks, setClicks] = useState(0); // 클릭 수 초기값 0

  // 카드 클릭 시 클릭 수 증가
  const handleCardClick = () => {
    setClicks(clicks + 1); // 클릭 수를 1 증가
  };

  // 좋아요 클릭 시 좋아요 수 증가
  const handleLikeClick = (event) => {
    event.stopPropagation(); // 좋아요 클릭이 카드 클릭으로 이어지지 않도록 방지
    setLikes(likes + 1); // 좋아요 수를 1 증가
  };

  return (
    <div
      onClick={handleCardClick} // 카드 클릭 시 handleCardClick 함수 호출
      style={{
        border: "1px solid #ccc", // 테두리 스타일
        borderRadius: "12px", // 모서리 둥글게
        padding: "16px", // 내부 여백
        marginBottom: "12px", // 아래쪽 여백
        cursor: "pointer", // 마우스를 올리면 포인터 커서로 변경
      }}
    >
      <h3>{title}</h3> {/* 영상 제목 */}
      <p>채널: {channel}</p> {/* 영상 채널 이름 */}
      <p>조회수: {views}</p> {/* 조회수 */}
      <p>클릭 수: {clicks}</p> {/* 클릭 수 */}
      <p>좋아요 수: {likes}</p> {/* 좋아요 수 */}
      <button onClick={handleLikeClick}> 좋아요</button> {/* 좋아요 버튼 */}
    </div>
  );
}

// VideoList 컴포넌트: 여러 개의 VideoCard를 보여주는 컴포넌트
function VideoList({ videos }) {
  return (
    <div>
      {videos.map((video) => (
        <VideoCard
          key={video.id} // 각 VideoCard 컴포넌트에 고유한 키 부여
          title={video.title} // 제목 전달
          channel={video.channel} // 채널 이름 전달
          views={video.views} // 조회수 전달
        />
      ))}
    </div>
  );
}

// App 컴포넌트: 전체 애플리케이션을 담당하는 컴포넌트
function App() {
  // filter 상태: 현재 선택된 카테고리를 저장
  const [filter, setFilter] = useState("전체");

  // 영상 목록 데이터
  const videos = [
    {
      id: 1, // 고유 ID
      title: "리액트 기초 강의", // 영상 제목
      channel: "코딩채널", // 채널명
      views: "10만", // 조회수 (문자열)
      category: "공부", // 카테고리
    },
    {
      id: 2,
      title: "자바스크립트 완벽 정리", // 영상 제목
      channel: "개발자TV", // 채널명
      views: "25만", // 조회수 (문자열)
      category: "자바스크립트", // 카테고리
    },
    {
      id: 3,
      title: "프론트엔드 취업 로드맵", // 영상 제목
      channel: "코딩랩", // 채널명
      views: "5만", // 조회수 (문자열)
      category: "취업", // 카테고리
    },
    {
      id: 4,
      title: "React props 쉽게 이해하기", // 영상 제목
      channel: "리액트쌤", // 채널명
      views: "8만", // 조회수 (문자열)
      category: "공부", // 카테고리
    },
  ];

  // filter 값에 따라 영상 목록을 필터링
  const filteredVideos =
    filter === "전체"
      ? videos // 필터가 '전체'일 경우, 모든 영상을 반환
      : videos.filter((video) => video.category === filter); // 필터가 다른 카테고리일 경우, 해당 카테고리의 영상만 반환

  return (
    <div style={{ padding: "20px" }}>
      <h1> 추천 영상</h1> {/* 헤딩 제목 */}
      <div style={{ marginBottom: "20px" }}>
        {/* 버튼을 클릭할 때마다 filter 상태 변경 */}
        <button onClick={() => setFilter("전체")}>전체</button>
        <button onClick={() => setFilter("공부")} style={{ marginLeft: "8px" }}>
          공부
        </button>
        <button onClick={() => setFilter("자바스크립트")} style={{ marginLeft: "8px" }}>
          자바스크립트
        </button>
        <button onClick={() => setFilter("취업")} style={{ marginLeft: "8px" }}>
          취업
        </button>
      </div>
      <p>현재 필터: {filter}</p> {/* 현재 선택된 필터 표시 */}
      <VideoList videos={filteredVideos} /> {/* 필터링된 영상 목록을 VideoList 컴포넌트로 전달 */}
    </div>
  );
}

export default App; // App 컴포넌트를 외부로 내보냄