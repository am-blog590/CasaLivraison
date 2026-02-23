module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.js"],
  coveragePathIgnorePatterns: ["/node_modules/"],
  setupFilesAfterEnv: ["./tests/setup.js"],
};
