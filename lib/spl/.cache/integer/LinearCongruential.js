/*  Requires: RandomNumberGenerator Iterator Stream  */

_declareType_6(
  "LinearCongruential",
  false,
  "LinearCongruential",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["parameters", "seed", "state"],
  "List",
);
_declareMethodList_3(["LinearCongruential"], "LinearCongruential", [[
  ["modulus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJhbWV0ZXJzLmF0KDNMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_parameters_1(_self), 3n);
  }, ["self"]),
], [
  ["nextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXh0U3RhdGUgLyBzZWxmLm1vZHVsdXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_nextState_1(_self), _modulus_1(_self));
  }, ["self"]),
], [
  ["nextState"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBjLCBtXSA9IHNlbGYucGFyYW1ldGVyczsKCQlzZWxmLnN0YXRlIDo9IChzZWxmLnN0YXRlICogYSArIGMpIFxcIG0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_parameters_1(_self), 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _c = _at_2(__SplVar1, 2n);
    let _m = _at_2(__SplVar1, 3n);
    return _stateMutateInPlace_2(
      _self,
      _reverseSolidusReverseSolidus_2(
        _plusSign_2(_asterisk_2(_state_1(_self), _a), _c),
        _m,
      ),
    );
  }, ["self"]),
], [
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGF0ZSA6PSBzZWxmLnNlZWQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stateMutateInPlace_2(_self, _seed_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "LinearCongruential", [[
  ["LinearCongruential"],
  ["parameters", "seed"],
  "eyA6cGFyYW1ldGVycyA6c2VlZCB8CgkJdW5jaGVja2VkTGluZWFyQ29uZ3J1ZW50aWFsKHBhcmFtZXRlcnMsIHNlZWQsIHNlZWQpCgl9",
  sl.annotateFunction(function (_parameters, _seed) {
    /* Statements */
    return _uncheckedLinearCongruential_3(_parameters, _seed, _seed);
  }, ["parameters", "seed"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "LinearCongruential", [[
  ["numericalRecipesLinearCongruential"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGluZWFyQ29uZ3J1ZW50aWFsKAoJCQlbMzg3N0wsIDI5NTczTCwgMTM5OTY4TF0sCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LinearCongruential_2([3877n, 29573n, 139968n], _self);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "LinearCongruential", [[
  ["lehmerGenerator"],
  ["p", "s0"],
  "eyA6cCA6czAgfAoJCWxldCBbYSwgbV0gPSBwOwoJCXMwLmlzQ29wcmltZShtKS5pZiB7CgkJCWxldCBzID0gczA7CgkJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJCWxldCB4ID0gczsKCQkJCXMgOj0gKGEgKiB4KSAlIG07CgkJCQl4IC8gbQoJCQl9IHsKCQkJCXMgOj0gczAKCQkJfQoJCX0gewoJCQlwLmVycm9yKCdsZWhtZXJHZW5lcmF0b3I6IHMgbm90IGNvcHJpbWUgd2l0aCBtJykKCQl9Cgl9",
  sl.annotateFunction(function (_p, _s0) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_p, 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _m = _at_2(__SplVar2, 2n);
    return _if_3(
      _isCoprime_2(_s0, _m),
      sl.annotateFunction(function () {
        /* Statements */
        let _s = _s0;
        return _FunctionStream_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _s;
            _s = _percentSign_2(_asterisk_2(_a, _x), _m);
            return _solidus_2(_x, _m);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _s = _s0;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "lehmerGenerator: s not coprime with m");
      }, []),
    );
  }, ["p", "s0"]),
], [
  ["lehmerGenerator"],
  ["p", "s", "n"],
  "eyA6cCA6cyA6biB8CgkJbGVobWVyR2VuZXJhdG9yKHAsIHMpLm5leHQobikKCX0=",
  sl.annotateFunction(function (_p, _s, _n) {
    /* Statements */
    return _next_2(_lehmerGenerator_2(_p, _s), _n);
  }, ["p", "s", "n"]),
], [
  ["linearCongruential"],
  ["self", "n", "shape"],
  "eyA6c2VsZiA6biA6c2hhcGUgfAoJCWxldCBrID0gc2hhcGUucHJvZHVjdDsKCQlzZWxmLmxpbmVhckNvbmdydWVudGlhbEZ1bmN0aW9uCgkJLm5lc3RMaXN0KG4sIGsgLSAxTCkKCQkucmVzaGFwZShzaGFwZSkKCX0=",
  sl.annotateFunction(function (_self, _n, _shape) {
    /* Statements */
    let _k = _product_1(_shape);
    return _reshape_2(
      _nestList_3(
        _linearCongruentialFunction_1(_self),
        _n,
        _hyphenMinus_2(_k, 1n),
      ),
      _shape,
    );
  }, ["self", "n", "shape"]),
], [
  ["linearCongruentialFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBjLCBtXSA9IHNlbGY7CgkJeyA6biB8CgkJCSgobiAqIGEpICsgYykgXFwgbQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar3, 1n);
    let _c = _at_2(__SplVar3, 2n);
    let _m = _at_2(__SplVar3, 3n);
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _reverseSolidusReverseSolidus_2(
        _plusSign_2(_asterisk_2(_n, _a), _c),
        _m,
      );
    }, ["n"]);
  }, ["self"]),
]]);
