import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient>;

if (!uri) {
  // 빌드(페이지 데이터 수집) 단계에서 모듈을 불러올 때는 실패하지 않고, 실제 요청 시에만 오류가 나도록 한다.
  // (MONGODB_URI 가 없는 프리뷰 환경에서도 빌드가 되도록)
  clientPromise = Promise.reject(new Error("MONGODB_URI 환경 변수가 설정되어 있지 않습니다."));
  clientPromise.catch(() => {});
} else if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = new MongoClient(uri).connect();
}

export default clientPromise;
