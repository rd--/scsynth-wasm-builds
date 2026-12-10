_declareMethodList_3(["ByteArray"], "HashFunction", [[
  ["basicDigest"],
  ["self", "algorithm"],
  "eyA6c2VsZiA6YWxnb3JpdGhtIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5wcm9taXNlKAoJCQljcnlwdG8uc3VidGxlLmRpZ2VzdChfYWxnb3JpdGhtLCBfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _algorithm) {
    /* Primitive */
    return sl.promise(
      crypto.subtle.digest(_algorithm, _self),
    );
  }, ["self", "algorithm"]),
], [
  ["digest"],
  ["self", "algorithm"],
  "eyA6c2VsZiA6YWxnb3JpdGhtIHwKCQlzZWxmLmJhc2ljRGlnZXN0KGFsZ29yaXRobSkudGhlbihCeXRlQXJyYXkvMSkKCX0=",
  sl.annotateFunction(function (_self, _algorithm) {
    /* Statements */
    return _then_2(_basicDigest_2(_self, _algorithm), _ByteArray_1);
  }, ["self", "algorithm"]),
], [
  ["hash"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJbGV0IGYvMCA9IHNlbGYubXVybXVySGFzaEdlbmVyYXRvcihzZWVkKTsKCQlmKCkKCX0=",
  sl.annotateFunction(function (_self, _seed) {
    /* Statements */
    let _f_0 = _murmurHashGenerator_2(_self, _seed);
    sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
    return _f_0();
  }, ["self", "seed"]),
], [
  ["hash"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNoKDIxNjYxMzYyNjFMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hash_2(_self, 2166136261n);
  }, ["self"]),
], [
  ["murmurHashGenerator"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJPHByaW1pdGl2ZToKCQlsZXQgaCA9IHNsLnRvRmxvYXQoX3NlZWQpID4+PiAwOwoJCWZ1bmN0aW9uIHJvdGF0ZUxlZnQobiwgcikgewoJCQlyZXR1cm4gKG4gPDwgcikgfCAobiA+Pj4gKDMyIC0gcikpOwoJCX0KCQlmdW5jdGlvbiBtaXggKGgsIGspIHsKCQkJY29uc3QgYzEgPSAweGNjOWUyZDUxOyAvKiAweGNjOWUyZDUxID09PSAzNDMyOTE4MzUzICovCgkJCWNvbnN0IGMyID0gMHgxYjg3MzU5MzsgLyogMHgxYjg3MzU5MyA9PT0gIDQ2MTg0NTkwNyAqLwoJCQljb25zdCByMSA9IDE1OyAvKiAzMiAtIDE1ID09PSAxNyAqLwoJCQljb25zdCByMiA9IDEzOyAvKiAzMiAtIDEzID09PSAxOSAqLwoJCQlrID0gTWF0aC5pbXVsKGssIGMxKTsKCQkJayA9IHJvdGF0ZUxlZnQoaywgcjEpOwoJCQlrID0gTWF0aC5pbXVsKGssIGMyKTsKCQkJY29uc3QgbSA9IDU7CgkJCWNvbnN0IG4gPSAweGU2NTQ2YjY0OyAvKiAweGU2NTQ2YjY0ID09PSAzODY0MjkyMTk2ICovCgkJCWggXj0gazsKCQkJaCA9IHJvdGF0ZUxlZnQoaCwgcjIpOwoJCQloID0gTWF0aC5pbXVsKGgsIG0pICsgbjsKCQkJcmV0dXJuIGg7CgkJfQoJCWZ1bmN0aW9uIGZtaXggKGgpIHsKCQkJaCBePSBoID4+PiAxNjsKCQkJaCA9IE1hdGguaW11bChoLCAweDg1ZWJjYTZiKTsgLyogMHg4NWViY2E2YiA9PT0gMjI0NjgyMjUwNyAqLwoJCQloIF49IGggPj4+IDEzOwoJCQloID0gTWF0aC5pbXVsKGgsIDB4YzJiMmFlMzUpOyAvKiAweGMyYjJhZTM1ID09PSAzMjY2NDg5OTA5ICovCgkJCWggXj0gaCA+Pj4gMTY7CgkJCXJldHVybiBoOwoJCX07CgkJY29uc3Qga2V5ID0gX3NlbGY7CgkJY29uc3QgbGVuID0ga2V5Lmxlbmd0aDsKCQlmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7CgkJCWggPSBtaXgoaCwga2V5W2ldKSB8IDA7CgkJfQoJCWggXj0gbGVuICYgMHhmZmZmZmZmZjsgLyogMHhmZmZmZmZmZiA9PT0gNDI5NDk2NzI5NSAqLwoJCXJldHVybiBzbC5wcm9jZWR1cmUoCgkJCWZ1bmN0aW9uICgpIHsKCQkJCWggPSBmbWl4KGgpID4+PiAwOwoJCQkJcmV0dXJuIGg7CgkJCX0KCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _seed) {
    /* Primitive */
    let h = sl.toFloat(_seed) >>> 0;
    function rotateLeft(n, r) {
      return (n << r) | (n >>> (32 - r));
    }
    function mix(h, k) {
      const c1 = 0xcc9e2d51; /* 0xcc9e2d51 === 3432918353 */
      const c2 = 0x1b873593; /* 0x1b873593 ===  461845907 */
      const r1 = 15; /* 32 - 15 === 17 */
      const r2 = 13; /* 32 - 13 === 19 */
      k = Math.imul(k, c1);
      k = rotateLeft(k, r1);
      k = Math.imul(k, c2);
      const m = 5;
      const n = 0xe6546b64; /* 0xe6546b64 === 3864292196 */
      h ^= k;
      h = rotateLeft(h, r2);
      h = Math.imul(h, m) + n;
      return h;
    }
    function fmix(h) {
      h ^= h >>> 16;
      h = Math.imul(h, 0x85ebca6b); /* 0x85ebca6b === 2246822507 */
      h ^= h >>> 13;
      h = Math.imul(h, 0xc2b2ae35); /* 0xc2b2ae35 === 3266489909 */
      h ^= h >>> 16;
      return h;
    }
    const key = _self;
    const len = key.length;
    for (let i = 0; i < len; i++) {
      h = mix(h, key[i]) | 0;
    }
    h ^= len & 0xffffffff; /* 0xffffffff === 4294967295 */
    return sl.procedure(
      function () {
        h = fmix(h) >>> 0;
        return h;
      },
    );
  }, ["self", "seed"]),
]]);
_declareMethodList_3(["String"], "HashFunction", [[
  ["digest"],
  ["self", "algorithm"],
  "eyA6c2VsZiA6YWxnb3JpdGhtIHwKCQlzZWxmLnV0ZjhCeXRlQXJyYXkuZGlnZXN0KGFsZ29yaXRobSkudGhlbihiYXNlMTZFbmNvZGUvMSkKCX0=",
  sl.annotateFunction(function (_self, _algorithm) {
    /* Statements */
    return _then_2(
      _digest_2(_utf8ByteArray_1(_self), _algorithm),
      _base16Encode_1,
    );
  }, ["self", "algorithm"]),
], [
  ["hash"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJbGV0IGYvMCA9IHNlbGYubXVybXVySGFzaEdlbmVyYXRvcihzZWVkKTsKCQlmKCkKCX0=",
  sl.annotateFunction(function (_self, _seed) {
    /* Statements */
    let _f_0 = _murmurHashGenerator_2(_self, _seed);
    sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
    return _f_0();
  }, ["self", "seed"]),
], [
  ["hash"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNoKDIxNjYxMzYyNjFMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hash_2(_self, 2166136261n);
  }, ["self"]),
], [
  ["murmurHashGenerator"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5Lm11cm11ckhhc2hHZW5lcmF0b3Ioc2VlZCkKCX0=",
  sl.annotateFunction(function (_self, _seed) {
    /* Statements */
    return _murmurHashGenerator_2(_utf8ByteArray_1(_self), _seed);
  }, ["self", "seed"]),
]]);
