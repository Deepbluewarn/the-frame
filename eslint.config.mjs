import next from "eslint-config-next/core-web-vitals";

const config = [
    { ignores: [".next/**", "next-env.d.ts"] },
    // 기존 코드가 마운트 후 setState 를 쓴다. 새로 생긴 규칙이라 경고로만 본다.
    ...next.map(c => c.plugins?.["react-hooks"]
        ? { ...c, rules: { ...c.rules, "react-hooks/set-state-in-effect": "warn" } }
        : c),
];

export default config;
