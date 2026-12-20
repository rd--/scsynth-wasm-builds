_declareMethodList_3(["ByteArray"], "HashFunction", [[
  ["digest"],
  ["self", "algorithm"],
  "eyA6c2VsZiA6YWxnb3JpdGhtIFN0cmluZyB8CgkJc2VsZi51bmNoZWNrZWREaWdlc3QoYWxnb3JpdGhtKS50aGVuKEJ5dGVBcnJheS8xKQoJfQ==",
  function (_self, _algorithm) {
    _algorithm = _String_1(_algorithm);
    return _then_2(_uncheckedDigest_2(_self, _algorithm), _ByteArray_1);
  },
], [
  ["hash"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCBJbnRlZ2VyIHwKCQlsZXQgZi8wID0gc2VsZi5tdXJtdXJIYXNoR2VuZXJhdG9yKHNlZWQpOwoJCWYoKQoJfQ==",
  function (_self, _seed) {
    _seed = _Integer_1(_seed);
    let _f_0 = _murmurHashGenerator_2(_self, _seed);
    sl.splArityCheck(
      _f_0,
      0,
      "Initializer: _f_0",
    );
    return _f_0();
  },
], [
  ["hash"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNoKDIxNjYxMzYyNjFMKQoJfQ==",
  function (_self) {
    return _hash_2(_self, 2166136261n);
  },
], [
  ["murmurHashGenerator"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX3NlZWQ7CgkJbGV0IGggPSBOdW1iZXIocDIpID4+PiAwOwoJCWZ1bmN0aW9uIHJvdGF0ZUxlZnQobiwgcikgewoJCQlyZXR1cm4gKG4gPDwgcikgfCAobiA+Pj4gKDMyIC0gcikpOwoJCX0KCQlmdW5jdGlvbiBtaXggKGgsIGspIHsKCQkJY29uc3QgYzEgPSAweGNjOWUyZDUxOyAvKiAweGNjOWUyZDUxID09PSAzNDMyOTE4MzUzICovCgkJCWNvbnN0IGMyID0gMHgxYjg3MzU5MzsgLyogMHgxYjg3MzU5MyA9PT0gIDQ2MTg0NTkwNyAqLwoJCQljb25zdCByMSA9IDE1OyAvKiAzMiAtIDE1ID09PSAxNyAqLwoJCQljb25zdCByMiA9IDEzOyAvKiAzMiAtIDEzID09PSAxOSAqLwoJCQlrID0gTWF0aC5pbXVsKGssIGMxKTsKCQkJayA9IHJvdGF0ZUxlZnQoaywgcjEpOwoJCQlrID0gTWF0aC5pbXVsKGssIGMyKTsKCQkJY29uc3QgbSA9IDU7CgkJCWNvbnN0IG4gPSAweGU2NTQ2YjY0OyAvKiAweGU2NTQ2YjY0ID09PSAzODY0MjkyMTk2ICovCgkJCWggXj0gazsKCQkJaCA9IHJvdGF0ZUxlZnQoaCwgcjIpOwoJCQloID0gTWF0aC5pbXVsKGgsIG0pICsgbjsKCQkJcmV0dXJuIGg7CgkJfQoJCWZ1bmN0aW9uIGZtaXggKGgpIHsKCQkJaCBePSBoID4+PiAxNjsKCQkJaCA9IE1hdGguaW11bChoLCAweDg1ZWJjYTZiKTsgLyogMHg4NWViY2E2YiA9PT0gMjI0NjgyMjUwNyAqLwoJCQloIF49IGggPj4+IDEzOwoJCQloID0gTWF0aC5pbXVsKGgsIDB4YzJiMmFlMzUpOyAvKiAweGMyYjJhZTM1ID09PSAzMjY2NDg5OTA5ICovCgkJCWggXj0gaCA+Pj4gMTY7CgkJCXJldHVybiBoOwoJCX07CgkJY29uc3Qga2V5ID0gcDE7CgkJY29uc3QgbGVuID0ga2V5Lmxlbmd0aDsKCQlmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7CgkJCWggPSBtaXgoaCwga2V5W2ldKSB8IDA7CgkJfQoJCWggXj0gbGVuICYgMHhmZmZmZmZmZjsgLyogMHhmZmZmZmZmZiA9PT0gNDI5NDk2NzI5NSAqLwoJCXJldHVybiBmdW5jdGlvbiAoKSB7CgkJCWggPSBmbWl4KGgpID4+PiAwOwoJCQlyZXR1cm4gaDsKCQl9OwoJCT4KCX0=",
  function (_self, _seed) {
    const p1 = _self;
    const p2 = _seed;
    let h = Number(p2) >>> 0;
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
    const key = p1;
    const len = key.length;
    for (let i = 0; i < len; i++) {
      h = mix(h, key[i]) | 0;
    }
    h ^= len & 0xffffffff; /* 0xffffffff === 4294967295 */
    return function () {
      h = fmix(h) >>> 0;
      return h;
    };
  },
], [
  ["uncheckedDigest"],
  ["self", "algorithm"],
  "eyA6c2VsZiA6YWxnb3JpdGhtIHwKCQk8cHJpbWl0aXZlOgkvKiAoQnl0ZUFycmF5LCBTdHJpbmcpIC0+IFByb21pc2UgICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hbGdvcml0aG07CgkJcmV0dXJuIGNyeXB0by5zdWJ0bGUuZGlnZXN0KHAyLCBwMSk7CgkJPgoJfQ==",
  function (_self, _algorithm) {
    const p1 = _self;
    const p2 = _algorithm;
    return crypto.subtle.digest(p2, p1);
  },
]]);
_declareMethodList_3(["String"], "HashFunction", [[
  ["digest"],
  ["self", "algorithm"],
  "eyA6c2VsZiA6YWxnb3JpdGhtIFN0cmluZyB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmRpZ2VzdChhbGdvcml0aG0pLnRoZW4oYmFzZTE2RW5jb2RlLzEpCgl9",
  function (_self, _algorithm) {
    _algorithm = _String_1(_algorithm);
    return _then_2(
      _digest_2(_utf8ByteArray_1(_self), _algorithm),
      _base16Encode_1,
    );
  },
], [
  ["hash"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCBJbnRlZ2VyIHwKCQlsZXQgZi8wID0gc2VsZi5tdXJtdXJIYXNoR2VuZXJhdG9yKHNlZWQpOwoJCWYoKQoJfQ==",
  function (_self, _seed) {
    _seed = _Integer_1(_seed);
    let _f_0 = _murmurHashGenerator_2(_self, _seed);
    sl.splArityCheck(
      _f_0,
      0,
      "Initializer: _f_0",
    );
    return _f_0();
  },
], [
  ["hash"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNoKDIxNjYxMzYyNjFMKQoJfQ==",
  function (_self) {
    return _hash_2(_self, 2166136261n);
  },
], [
  ["murmurHashGenerator"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCBJbnRlZ2VyIHwKCQlzZWxmLnV0ZjhCeXRlQXJyYXkubXVybXVySGFzaEdlbmVyYXRvcihzZWVkKQoJfQ==",
  function (_self, _seed) {
    _seed = _Integer_1(_seed);
    return _murmurHashGenerator_2(_utf8ByteArray_1(_self), _seed);
  },
]]);
