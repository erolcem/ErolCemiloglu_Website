---
title: A self-hosted language model
summary: The model runs on a borrowed cloud graphics processor and answers a Python program on my own computer.
start: "2025"
end: "2025"
order: 7
poster: ../../assets/media/self-hosted-language-model.jpg
alt: A terminal shows a conversation in which the model questions a student about operational amplifiers
caption: The study program in its tutor mode. The model checks each answer and asks the next question, and the waiting time is shown as it was.
video: ../../assets/media/self-hosted-language-model.mp4
tools: [Python, Ollama, Qwen 2.5, Google Colab, ngrok]
repo: erolcem/LLM_API
needs:
  - Why you built it instead of paying for a service, in a sentence of your own.
  - The usual time to an answer, if you have measured it.
---

## The problem

A language model of a useful size needs more memory than the graphics processor of an ordinary laptop has. Google Colab lends out such a processor without charge, but only for a few hours at a time and only inside a notebook in the browser. This project lets a program on another computer use the model in that notebook.

## How it works

A script in the notebook installs Ollama, which runs the model, and downloads Qwen 2.5 with 14 billion parameters. It then opens a tunnel, so that a program elsewhere can send requests to the notebook. On my computer, one Python class sends each message and keeps the conversation.

The recording shows a small study program built on that class. In its tutor mode the model is told never to explain a topic directly, and to lead the student to the answer with one question at a time.

## What governed the design

The model can attend to only so much text at once, so a long conversation has to be cut. The class keeps the latest 50 messages and drops the oldest first. It can also ask the model to summarise the conversation and continue from the summary, which keeps the main facts at the cost of the detail.
