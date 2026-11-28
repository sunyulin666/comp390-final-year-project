# Secure Multi-Party Computation Collaboration Demo

Undergraduate final-year project for COMP390 at the University of Liverpool.

This Flask and Vue web app lets users create and join collaborative computation
tasks. It uses TinySMPC to demonstrate how additive secret sharing can be used
to sum values contributed by multiple participants.

## How it works

- The **Vue frontend** lets users create, join, and view collaborative computation tasks.
- The **Flask backend** handles registration, sign-in, and task state. The demo stores accounts and task data in local JSON files.
- For a sum task, **TinySMPC** splits each contribution into shares across simulated parties, adds the shares, and reconstructs the aggregate.

The parties are simulated inside the Flask application. Run the demo locally with synthetic inputs and throwaway passwords.

## Demo check

In a Flask test-client run, two demo accounts registered, signed in, and joined the same sum task. They submitted **19** and **23**, and the application returned **42** when the task was finished.

## Dissertation

*A company MPC collaborative system* (COMP390, University of Liverpool, 2022–23) describes the prototype design and discusses secure multi-party computation, oblivious transfer, and homomorphic encryption.

## Run locally

[Windows setup and demo instructions](mpc-github-upload/webapp/SETUP.md)
