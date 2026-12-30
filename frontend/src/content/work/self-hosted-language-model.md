---
title: A self-hosted language model
summary: A language model that runs on a free graphics processor in the cloud and answers Python programs on my own computer.
start: "2025-11"
end: "2026-01"
order: 5.5
poster: ../../assets/media/self-hosted-language-model.jpg
alt: A terminal shows a conversation in which the model questions a student about operational amplifiers
caption: The study program in its tutor mode. The model checks each answer and asks the next question, and the waiting time is shown as it was.
stages:
  - name: Host
    detail: A notebook on Google Colab runs the model on a free graphics processor.
  - name: Tunnel
    detail: ngrok gives the notebook an address that other computers can reach.
  - name: Ask
    detail: A Python class sends the question with the conversation so far.
  - name: Answer
    detail: The reply comes back and joins the conversation.
video: ../../assets/media/self-hosted-language-model.mp4
tools: [Python, Ollama, Qwen 2.5, Google Colab, ngrok, ROS 2]
links:
  - label: Repo
    url: https://github.com/erolcem/LLM_API
home: false
---

## The project

A language model of a useful size needs more memory than the graphics processor of an ordinary laptop has, and Google Colab lends out a larger one without charge. I set out to run a model there and call it from my own programs, as a remote part of larger projects.

## What I built

A script in the notebook installs and starts Qwen 2.5, with 14 billion parameters, and opens the tunnel. On my computer, one Python class holds the conversation. It keeps the latest 50 messages, because the model can attend to only so much text at once, and it can replace a long conversation with the model's own summary.

On that class I wrote a study program, and a ROS 2 node that gives the model a robot's state and publishes its reply as a command.

## What resulted

The recording shows the study program, in which the model leads a student to the answer one question at a time. The free processor is lent for only a few hours, after which the notebook must be started again.
