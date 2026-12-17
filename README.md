# LumenCompute · Verifying work in Lumen 35B training

How do you credit a PC when a worker retries a task or another device finishes it first? LumenCompute compares verified results with training checkpoints and counts each accepted contribution once.

## Reproduce a reward calculation
1. Open the [step 477 demo](https://lumencompute.ai/demo.html?en) and note the total.
2. Add a duplicate. The total should stay the same.
3. Remove a credited task and compare the new total.

Our v16 run recorded 9,417 training tokens and 313 incorporated external worker fragments across steps 524–543. The worker shared an internal PC, so this run cannot establish the speedup from adding a separate machine. The demo illustrates accounting. It does not reproduce model training.

[Website](https://lumencompute.ai/) · [English whitepaper](https://lumencompute.ai/Lumen-EN.pdf)

## 루멘 35B 학습에 반영된 작업을 검산하는 방법

작업을 재시도하거나 다른 장비가 먼저 끝내면 누구에게 보상을 줘야 할까요? 루멘 컴퓨트는 검증을 통과한 결과를 모델 저장 기록과 대조해 실제 반영된 작업을 한 번만 인정합니다.

1. [477단계 데모](https://lumencompute.ai/demo.html)에서 보상 합계를 확인하세요.
2. 중복 작업을 추가해 합계가 그대로인지 확인하세요.
3. 인정된 작업 하나를 빼고 합계를 비교하세요.

v16의 524~543단계에서 학습 토큰 9,417개를 처리했고 외부 작업 조각 313개가 반영됐습니다. 외부 프로그램을 내부 PC에서 함께 실행해 독립 장비를 추가할 때의 가속 효과는 확인하지 못했습니다. 데모에서는 보상 계산만 재현합니다.

[홈페이지](https://lumencompute.ai/ko.html) · [한국어 백서](https://lumencompute.ai/Lumen-KO.pdf)

Base Sepolia testnet only. No token sale. Test balances do not convert to mainnet tokens.

Base Sepolia 시험 단계입니다. 토큰 판매는 없으며 시험 잔액은 정식 루멘으로 전환되지 않습니다.
