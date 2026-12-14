// 이 페이지는 빌드할 때 한 번 만들어지므로, 아래 시각이 곧 마지막 배포 시각입니다.
const deployedAt = new Date().toLocaleString("ko-KR", {
  timeZone: "Asia/Seoul",
  dateStyle: "long",
  timeStyle: "short",
});

export default function Home() {
  return (
    <main className="page">
      <h1>miniminiapp</h1>
      <p>GitHub에 코드를 올리면 Vercel이 자동으로 배포합니다.</p>
      <p className="meta">마지막 배포: {deployedAt} (한국 시간)</p>
    </main>
  );
}
