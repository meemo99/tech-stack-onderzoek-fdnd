import { getEras, getQuestions } from "@/data/eras";
import Timeline from "@/components/organisms/Timeline";
import Quiz from "@/components/organisms/Quiz";

export default async function Home() {
  const eras = await getEras();
  const questions = await getQuestions();
  // Zorgt ervoor dat niet alles tegelijk wordt meegegeven
  const publicQuestions = questions.map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options.map(({ key, answer }) => ({ key, answer })),
  }));

  return (
    <>
      <Timeline eras={eras} />
      <Quiz questions={questions} />
    </>
  );
}
