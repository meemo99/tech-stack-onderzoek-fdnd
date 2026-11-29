import { getEras, getQuestions } from "@/data/eras";
import Timeline from "@/components/organisms/Timeline";
import Quiz from "@/components/organisms/Quiz";

export default async function Home() {
  const eras = await getEras();
  const questions = await getQuestions();

  return (
    <>
      <Timeline eras={eras} />
      <Quiz questions={questions} />
    </>
  );
}