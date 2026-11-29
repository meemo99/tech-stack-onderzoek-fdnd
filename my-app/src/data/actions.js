// markeert functies als server actions
"use server";

import { getQuestions } from "@/data/eras";

export async function checkAnswer(previous, formData) {
    // Number zet formData.get om naar getallen
    const questionId = Number(formData.get("questionId"));
    const chosenKey = formData.get("answer");

    // vraag opzoeken
    // Als id niet overeenkomt, error-melding
    const questions = await getQuestions();
    const question = questions.find((q) => q.id === questionId);
    if (!question) return { error: "Vraag niet gevonden." };


    // Zoekt of het antwoord waar is
    // .key pakt de letter (A,B,C etc)
    // chosenKey vergelijkt antwoord gebruiker + database
    const correctKey = question.options.find((o) => o.is_correct).key;
    const isCorrect = chosenKey === correctKey;

    // Geeft het antwoord als nieuwe state
    return {
        chosenKey,
        correctKey,
        isCorrect,
        explanation: isCorrect ? question.explanation_correct : question.explanation_wrong,
    };
}

