/*  Requires: RandomNumberGenerator Iterator Stream  */

_declareType_6(
  "MersenneTwister",
  false,
  "MersenneTwister",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["seed", "generatorFunction"],
  "Float",
);
_declareMethodList_3(["MersenneTwister"], "MersenneTwister", [[
  ["nextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMCA9IHNlbGYuZ2VuZXJhdG9yRnVuY3Rpb247CgkJZigpCgl9",
  function (_self) {
    let _f_0 = _generatorFunction_1(_self);
    sl.splArityCheck(
      _f_0,
      0,
      "Initializer: _f_0",
    );
    return _f_0();
  },
], [
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW5lcmF0b3JGdW5jdGlvbiA6PSBzZWxmLnNlZWQubXQ1M1JhbmRvbU51bWJlckdlbmVyYXRvcgoJfQ==",
  function (_self) {
    return _generatorFunctionMutateInPlace_2(
      _self,
      _mt53RandomNumberGenerator_1(_seed_1(_self)),
    );
  },
]]);
_declareMethodList_3(["Integer"], "MersenneTwister", [[
  ["MersenneTwister"],
  ["seed"],
  "eyA6c2VlZCBTbWFsbEludGVnZXIgfAoJCXVuY2hlY2tlZE1lcnNlbm5lVHdpc3RlcigKCQkJc2VlZCwKCQkJc2VlZC5tdDUzUmFuZG9tTnVtYmVyR2VuZXJhdG9yCgkJKQoJfQ==",
  function (_seed) {
    _seed = _SmallInteger_1(_seed);
    return _uncheckedMersenneTwister_2(
      _seed,
      _mt53RandomNumberGenerator_1(_seed),
    );
  },
]]);
_declareMethodList_3(["Float"], "MersenneTwister", [[
  ["mt53RandomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBtdCA9IG5ldyBzbC5NZXJzZW5uZVR3aXN0ZXIoX3NlbGYpOwoJCXJldHVybiBmdW5jdGlvbiAoKSB7CgkJCXJldHVybiBtdC5nZW5yYW5kX3JlczUzKCk7CgkJfTsKCQk+Cgl9",
  function (_self) {
    const mt = new sl.MersenneTwister(_self);
    return function () {
      return mt.genrand_res53();
    };
  },
]]);
_declareMethodList_3(["Void"], "MersenneTwister", [[
  ["MersenneTwister"],
  [],
  "ewoJCU1lcnNlbm5lVHdpc3RlcigKCQkJc3lzdGVtLmFic29sdXRlVGltZUluTWlsbGlzZWNvbmRzLnJvdW5kCgkJKQoJfQ==",
  function () {
    return _MersenneTwister_1(_round_1(_absoluteTimeInMilliseconds_1(_system)));
  },
]]);
