/*  Requires: RandomNumberGenerator Iterator Stream  */

_declareMethodList_3(["Float"], "SplitMix", [[
  ["splitMix32RandomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlsZXQgYSA9IF9zZWxmOwoJCXJldHVybiBmdW5jdGlvbiAoKSB7CgkJCWEgfD0gMDsKCQkJYSA9IGEgKyAweDllMzc3OWI5IHwgMDsKCQkJbGV0IHQgPSBhIF4gYSA+Pj4gMTU7CgkJCXQgPSBNYXRoLmltdWwodCwgMHg4NWViY2E2Yik7CgkJCXQgPSB0IF4gdCA+Pj4gMTM7CgkJCXQgPSBNYXRoLmltdWwodCwgMHhjMmIyYWUzNSk7CgkJCXJldHVybiAoKHQgPSB0IF4gdCA+Pj4gMTYpID4+PiAwKSAvIDQyOTQ5NjcyOTY7CgkJfTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let a = _self;
    return function () {
      a |= 0;
      a = a + 0x9e3779b9 | 0;
      let t = a ^ a >>> 15;
      t = Math.imul(t, 0x85ebca6b);
      t = t ^ t >>> 13;
      t = Math.imul(t, 0xc2b2ae35);
      return ((t = t ^ t >>> 16) >>> 0) / 4294967296;
    };
  }, ["self"]),
]]);
_declareType_6(
  "SplitMix",
  false,
  "SplitMix",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["seed", "generatorFunction"],
  "Float",
);
_declareMethodList_3(["SplitMix"], "SplitMix", [[
  ["nextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMCA9IHNlbGYuZ2VuZXJhdG9yRnVuY3Rpb247CgkJZigpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_0 = _generatorFunction_1(_self);
    sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
    return _f_0();
  }, ["self"]),
], [
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW5lcmF0b3JGdW5jdGlvbiA6PSBzZWxmLnNlZWQuc3BsaXRNaXgzMlJhbmRvbU51bWJlckdlbmVyYXRvcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _generatorFunctionMutateInPlace_2(
      _self,
      _splitMix32RandomNumberGenerator_1(_seed_1(_self)),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "SplitMix", [[
  ["SplitMix"],
  ["seed"],
  "eyA6c2VlZCBTbWFsbEludGVnZXIgfAoJCXVuY2hlY2tlZFNwbGl0TWl4KAoJCQlzZWVkLAoJCQlzZWVkLnNwbGl0TWl4MzJSYW5kb21OdW1iZXJHZW5lcmF0b3IKCQkpCgl9",
  sl.annotateFunction(function (_seed) {
    /* Statements */
    _seed = _SmallInteger_1(_seed);
    return _uncheckedSplitMix_2(
      _seed,
      _splitMix32RandomNumberGenerator_1(_seed),
    );
  }, ["seed"]),
]]);
_declareMethodList_3(["Void"], "SplitMix", [[
  ["SplitMix"],
  [],
  "ewoJCVNwbGl0TWl4KHN5c3RlbS5hYnNvbHV0ZVRpbWUpCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _SplitMix_1(_absoluteTime_1(_system));
  }, []),
]]);
