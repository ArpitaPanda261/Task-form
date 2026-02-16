# Eventually Consistent Form

## Overview

A React application demonstrating an eventually consistent form submission system with retry handling and duplicate prevention.

## Features

* Collects Email and Amount
* Shows immediate **Pending** state
* Handles:

  * Success (200)
  * Temporary failure (503)
  * Delayed success (5–10 seconds)
* Automatic retry (max 3 attempts)
* Prevents duplicate submissions
* UI clearly reflects current state

## State Transitions

idle → pending → success
idle → pending → retrying → success
idle → pending → retrying → failed

## Retry Logic

* Retries automatically on temporary failure (503)
* Maximum retry attempts: 3
* Delay between retries: 2 seconds

## Duplicate Prevention

* Each submission uses a unique requestId
* Submit button disabled during processing
* Records added only once per requestId

## Tech Stack

* React (Vite)
* JavaScript
* Mock API (Promise + setTimeout)

## Live Demo

https://arpitapanda261.github.io/Task-form/

## Repository

https://github.com/ArpitaPanda261/Task-form

## Run Locally

```
npm install
npm run dev
```
