---
title: "Solar Power Output Prediction Using PSO-Optimized LSTM with CUDA-Accelerated Training"
authors: ["Spoorthi G S", "Abhijna S P", "Ankith Krishna Bhargav", "Abhay K R Gowda", "Amogh K S"]
venue: "ICSIT 2026, Nagpur"
links:
  - label: "Paper"
    url: "https://ieeexplore.ieee.org/document/11765336"
order: 1
isNew: true
abstract: >-
  Solar power prediction is challenging due to the nonlinear, dynamic nature of environmental factors such as irradiance, temperature, and weather. Neural networks capture such relationships effectively, but their performance is highly sensitive to hyperparameter selection. This paper proposes a solar power forecasting framework combining Long Short-Term Memory (LSTM) networks with Particle Swarm Optimization (PSO) for automated hyperparameter tuning. A multi-objective fitness function jointly minimizes prediction error, generalization gap, and computational cost, with CUDA-based GPU acceleration incorporated to analyze its effect on optimization behavior. Validated on the PVDAQ System 50 dataset and a real-world dataset across multiple independent seed runs, the optimized model shows improved predictive performance. Incorporating computational cost into the fitness function introduces hardware-dependent behavior: CUDA optimization consistently converges to stable configurations, while CPU optimization favors boundary learning rates that destabilize during full-scale training despite appearing stable under PSO's reduced-scale evaluation, indicating that hardware environment affects both optimization outcomes and fitness-signal reliability.
cite: |
  @INPROCEEDINGS{11765336,
    author={S, Spoorthi G and P, Abhijna S and Bhargav, Ankith Krishna and Gowda, Abhay K R and S, Amogh K},
    booktitle={2026 International Conference on Sustainability, Innovation & Technology (ICSIT)},
    title={Solar Power Output Prediction Using PSO-Optimized LSTM with CUDA-Accelerated Training},
    year={2026},
    volume={},
    number={},
    pages={1-6},
    keywords={Modeling;Optimization;Long short term memory;Central Processing Unit;Printing;Training;Radio access networks;Regional area networks;Seeds (agriculture);Hardware;Solar Power Prediction;LSTM;Particle Swarm Optimization;CUDA;Time-Series Forecasting;Multi-Objective Optimization},
    doi={10.1109/ICSIT70359.2026.11765336}}
---
