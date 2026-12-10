/*  Requires: RandomNumberGenerator Iterator Stream  */

_declareType_6(
  "Sfc32",
  false,
  "Sfc32",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["seed", "generatorFunction"],
  "List",
);
_declareMethodList_3(["Sfc32"], "Sfc32", [[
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
  "eyA6c2VsZiB8CgkJc2VsZi5nZW5lcmF0b3JGdW5jdGlvbiA6PSBzZWxmLnNlZWQuc2ZjMzJTdGF0ZS5zZmMzMlJhbmRvbU51bWJlckdlbmVyYXRvcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _generatorFunctionMutateInPlace_2(
      _self,
      _sfc32RandomNumberGenerator_1(_sfc32State_1(_seed_1(_self))),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Sfc32", [[
  ["Sfc32"],
  ["seed"],
  "eyA6c2VlZCB8CgkJc2VlZCA6PSBzZWVkLnNmYzMyU3RhdGU7CgkJdW5jaGVja2VkU2ZjMzIoCgkJCXNlZWQsCgkJCXNlZWQuc2ZjMzJSYW5kb21OdW1iZXJHZW5lcmF0b3IKCQkpCgl9",
  sl.annotateFunction(function (_seed) {
    /* Statements */
    _seed = _sfc32State_1(_seed);
    return _uncheckedSfc32_2(_seed, _sfc32RandomNumberGenerator_1(_seed));
  }, ["seed"]),
], [
  ["sfc32RandomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZmMzMlN0YXRlLnVuY2hlY2tlZFNmYzMyUmFuZG9tTnVtYmVyR2VuZXJhdG9yCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedSfc32RandomNumberGenerator_1(_sfc32State_1(_self));
  }, ["self"]),
], [
  ["sfc32State"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDQpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQknTGlzdD4+c2ZjMzJTdGF0ZTogaW52YWxpZCBsaXN0Jy5lcnJvcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("List>>sfc32State: invalid list");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedSfc32RandomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL2dpdGh1Yi5jb20vYnJ5Yy9jb2RlL2Jsb2IvbWFzdGVyL2pzaGFzaC9QUk5Hcy5tZCAqLwoJCWxldCBhID0gX3NlbGZbMF07CgkJbGV0IGIgPSBfc2VsZlsxXTsKCQlsZXQgYyA9IF9zZWxmWzJdOwoJCWxldCBkID0gX3NlbGZbM107CgkJcmV0dXJuIGZ1bmN0aW9uICgpIHsKCQkJYSB8PSAwOwoJCQliIHw9IDA7CgkJCWMgfD0gMDsKCQkJZCB8PSAwOwoJCQljb25zdCB0ID0gKGEgKyBiIHwgMCkgKyBkIHwgMDsKCQkJZCA9IGQgKyAxIHwgMDsKCQkJYSA9IGIgXiBiID4+PiA5OwoJCQliID0gYyArIChjIDw8IDMpIHwgMDsKCQkJYyA9IGMgPDwgMjEgfCBjID4+PiAxMTsKCQkJYyA9IGMgKyB0IHwgMDsKCQkJcmV0dXJuICh0ID4+PiAwKSAvIDQyOTQ5NjcyOTY7CgkJfTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let a = _self[0];
    let b = _self[1];
    let c = _self[2];
    let d = _self[3];
    return function () {
      a |= 0;
      b |= 0;
      c |= 0;
      d |= 0;
      const t = (a + b | 0) + d | 0;
      d = d + 1 | 0;
      a = b ^ b >>> 9;
      b = c + (c << 3) | 0;
      c = c << 21 | c >>> 11;
      c = c + t | 0;
      return (t >>> 0) / 4294967296;
    };
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Sfc32", [[
  ["Sfc32"],
  ["self"],
  "eyA6c2VsZiB8CgkJU2ZjMzIoCgkJCXNlbGYuc2ZjMzJTdGF0ZSgyMTY2MTM2MjYxKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Sfc32_1(_sfc32State_2(_self, 2166136261n));
  }, ["self"]),
], [
  ["sfc32State"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJbGV0IGdlbmVyYXRvci8wID0gc2VsZi5tdXJtdXJIYXNoR2VuZXJhdG9yKHNlZWQpOwoJCVsKCQkJZ2VuZXJhdG9yKCksCgkJCWdlbmVyYXRvcigpLAoJCQlnZW5lcmF0b3IoKSwKCQkJZ2VuZXJhdG9yKCkKCQldCgl9",
  sl.annotateFunction(function (_self, _seed) {
    /* Statements */
    let _generator_0 = _murmurHashGenerator_2(_self, _seed);
    sl.splArityCheck(_generator_0, 0, "Initializer: _generator_0");
    return [_generator_0(), _generator_0(), _generator_0(), _generator_0()];
  }, ["self", "seed"]),
], [
  ["sfc32State"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZmMzMlN0YXRlKDIxNjYxMzYyNjEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sfc32State_2(_self, 2166136261n);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Sfc32", [[
  ["Sfc32"],
  ["self"],
  "eyA6c2VsZiB8CgkJU2ZjMzIoc2VsZi5zZmMzMlN0YXRlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Sfc32_1(_sfc32State_1(_self));
  }, ["self"]),
], [
  ["sfc32State"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cnVuY2F0ZS5pbkVuZ2xpc2hXb3Jkcy5zZmMzMlN0YXRlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sfc32State_1(_inEnglishWords_1(_truncate_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Sfc32", [[
  ["Sfc32"],
  [],
  "ewoJCVNmYzMyKAoJCQlzeXN0ZW0uYWJzb2x1dGVUaW1lLnJvdW5kLnNmYzMyU3RhdGUKCQkpCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _Sfc32_1(_sfc32State_1(_round_1(_absoluteTime_1(_system))));
  }, []),
]]);
