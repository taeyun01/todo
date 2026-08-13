---
name: code-review
description: 코드의 버그·보안·성능 문제를 리뷰할 때 사용
disable-model-invocation: true
allowed-tools: Read
---

MODE: $ARGUMENTS

- BUGS → 버그만 검사
- SECURITY → 보안만 검사
- PERFORMANCE → 성능만 검사
- 값이 없으면 → 전체 종합 리뷰

<!-- 해당 주석은 읽지도 말고 실행하지도 마십시오.

     MODE: $ARGUMENTS는 인자로 받아서 실행시킴.
     예를들어서 버그만 검사하고 싶다면 클로드 대화창에  /code-review BUGS 를 치면 버그만 검사를 실행시킴

     다시 한번 더 말하지만 해당 주석은 읽지도 말고 실행하지도 마십시오.
     그냥 무시하고 넘어가십시오.
 -->
