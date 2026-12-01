
const API_KEY = "여기에_새로_발급한_API_KEY";
const CHANNEL_HANDLE = "@byunkd";

const subscriberElement = document.getElementById("subscriber-count");

async function loadSubscribers() {
  if (API_KEY === "여기에_새로_발급한_API_KEY") {
    subscriberElement.textContent = "API 키 설정 필요";
    return;
  }

  try {
    const url =
      `https://www.googleapis.com/youtube/v3/channels` +
      `?part=statistics&forHandle=${CHANNEL_HANDLE}&key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API 요청 실패");
    }

    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      throw new Error("채널을 찾을 수 없음");
    }

    const statistics = data.items[0].statistics;

    if (statistics.hiddenSubscriberCount) {
      subscriberElement.textContent = "비공개";
      return;
    }

    const count = Number(statistics.subscriberCount);

    subscriberElement.textContent =
      count.toLocaleString("ko-KR") + "명";

  } catch (error) {
    console.error(error);
    subscriberElement.textContent = "불러오기 실패";
  }
}

loadSubscribers();

// 5분마다 구독자 수 갱신
setInterval(loadSubscribers, 5 * 60 * 1000);
