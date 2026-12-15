export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // `npm version -m "release: %s"` in publish.yml produces `release: X.Y.Z`
    'type-enum': [
      2,
      'always',
      [
        'build',
        'chore',
        'ci',
        'docs',
        'feat',
        'fix',
        'perf',
        'refactor',
        'release',
        'revert',
        'style',
        'test',
      ],
    ],
  },
};
