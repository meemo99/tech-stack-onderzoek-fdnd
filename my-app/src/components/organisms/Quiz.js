"use client";

import { useActionState } from "react";
import { checkAnswer } from "@/data/actions";

function Question({ question, number }) {
    const [state, formAction, isPending] = useActionState(checkAnswer, null);

    const isAnswered = Boolean(state?.chosenKey);

    // Bepaalt per optie welke class het label krijgt
    function labelClass(key) {
        if (!isAnswered) return undefined;
        if (key === state.correctKey) return "correct";
        if (key === state.chosenKey) return "incorrect";
        return undefined;
    }

    return (
        // geen POST nodig in next, action=".." = method="POST"
        // action wordt automatisch afgehandeld als POST

        <form action={formAction}
            id={`vraag-${question.id}`}
            className="quizCard"
        >
            <p>Vraag {number}</p>

            <fieldset disabled={isAnswered}>
                <legend>{question.question}</legend>

                {question.options.map((option) => (
                    <label key={option.key} className={labelClass(option.key)}>
                        <input
                            type="radio"
                            name="answer"
                            value={option.key}
                            defaultChecked={state?.chosenKey === option.key}
                            required
                        />
                        <span>{option.key}</span> {option.answer}
                    </label>
                ))}
            </fieldset>

            {!isAnswered && (
                <button
                    type="submit"
                    name="questionId"
                    value={question.id}
                    disabled={isPending}
                >
                    {isPending ? "Bezig met controleren…" : "Controleer"}
                </button>
            )}

            <output>
                {state?.error && <p>{state.error}</p>}
                {isAnswered && (
                    <p className={state.isCorrect ? "correct" : "incorrect"}>
                        {state.explanation}
                    </p>
                )}
            </output>
        </form>
    );
}

export default function Quiz({ questions }) {
    return (
        <section>
            {questions.map((question, index) => (
                <Question key={question.id} question={question} number={index + 1} />
            ))}
        </section>
    );
}