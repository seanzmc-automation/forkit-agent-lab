# Parcel lab

A small, disposable project for practicing fork pull requests, CI failures and approvals. It counts boxes of six items. All examples are fictional. Nothing is shipped or deployed.

## Run locally

Use Node.js 22 or later. There are no dependencies to install.

```sh
node --test parcels.test.mjs
node validate.mjs expo-config
node validate.mjs native-version
```

| Check | What it tests |
| --- | --- |
| check | Parcel counts for empty, full and partially filled boxes |
| expo-config | The dummy configuration stays in simulation mode |
| native-version | The two sample version numbers agree. Simulated native changes require an increase unless the owner grants the exercise exception. |

## Practice on a fork

Start each exercise from the current upstream main branch. Use a unique branch on your fork. For a planned failure drill, add a case for 13 items with a deliberately low expected box count in `cases.json`. Inspect the failing check, correct the example on the same branch, and verify the new commit. Keep the baseline tests intact.

The manual approval exercise only prints a message on a hosted runner. It has no checkout, credentials, upload or external deployment step. Leave it idle unless the owner requests a separate approval exercise.

This branch exercises an ordinary fork push.
