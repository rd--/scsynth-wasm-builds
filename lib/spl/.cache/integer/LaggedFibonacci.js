_declareType_6(
  "LaggedFibonacci",
  false,
  "LaggedFibonacci",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["parameters", "seed", "state"],
  "List",
);
_declareMethodList_3(["LaggedFibonacci"], "LaggedFibonacci", [[
  ["modulus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJhbWV0ZXJzLmF0KDMpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_parameters_1(_self), 3n);
  }, ["self"]),
], [
  ["nextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXh0UmFuZG9tRnJhY3Rpb24uRmxvYXQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float_1(_nextRandomFraction_1(_self));
  }, ["self"]),
], [
  ["nextRandomFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtqLCBrLCB4XSA9IHNlbGYuc3RhdGU7CgkJbGV0IFtzLCByLCBtXSA9IHNlbGYucGFyYW1ldGVyczsKCQlsZXQgeiA9IHhba10gKyB4W2pdICUgbTsKCQl4W2tdIDo9IHo7CgkJaiA6PSBqIC0gMUw7CgkJayA6PSBrIC0gMUw7CgkJKGogPCAxTCkuaWYgewoJCQlqIDo9IHIKCQl9IHsKCQkJKGsgPCAxTCkuaWZUcnVlIHsKCQkJCWsgOj0gcgoJCQl9CgkJfTsKCQlzZWxmLnN0YXRlIDo9IFtqLCBrLCB4XTsKCQl6IC8gbQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_state_1(_self), 3n);
    let _j = _at_2(__SplVar1, 1n);
    let _k = _at_2(__SplVar1, 2n);
    let _x = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_parameters_1(_self), 3n);
    let _s = _at_2(__SplVar2, 1n);
    let _r = _at_2(__SplVar2, 2n);
    let _m = _at_2(__SplVar2, 3n);
    let _z = _percentSign_2(_plusSign_2(_at_2(_x, _k), _at_2(_x, _j)), _m);
    _putInPlace_3(_x, _k, _z);
    _j = _hyphenMinus_2(_j, 1n);
    _k = _hyphenMinus_2(_k, 1n);
    _if_3(
      _lessThanSign_2(_j, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _j = _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifTrue_2(
          _lessThanSign_2(_k, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _r;
          }, []),
        );
      }, []),
    );
    _stateMutateInPlace_2(_self, [_j, _k, _x]);
    return _solidus_2(_z, _m);
  }, ["self"]),
], [
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtzLCByLCBtXSA9IHNlbGYucGFyYW1ldGVyczsKCQlsZXQgayA9IHNlbGYuc2VlZDsKCQlsZXQgeCA9IExpc3QociwgbmlsKTsKCQkxLnRvRG8ocikgeyA6aSB8CgkJCWsgOj0gayAqIDYzNjQxMzYyMjM4NDY3OTMwMDVMICsgMTQ0MjY5NTA0MDg4ODk2MzQwN0wgJSBtOwoJCQl4W2ldIDo9IGsKCQl9OwoJCXNlbGYuc3RhdGUgOj0gW3MsIHIsIHhdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_parameters_1(_self), 3n);
    let _s = _at_2(__SplVar3, 1n);
    let _r = _at_2(__SplVar3, 2n);
    let _m = _at_2(__SplVar3, 3n);
    let _k = _seed_1(_self);
    let _x = _List_2(_r, null);
    _toDo_3(
      1n,
      _r,
      sl.annotateFunction(function (_i) {
        /* Statements */
        _k = _percentSign_2(
          _plusSign_2(
            _asterisk_2(_k, 6364136223846793005n),
            1442695040888963407n,
          ),
          _m,
        );
        return _putInPlace_3(_x, _i, _k);
      }, ["i"]),
    );
    return _stateMutateInPlace_2(_self, [_s, _r, _x]);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "LaggedFibonacci", [[
  ["LaggedFibonacci"],
  ["s", "r", "k", "m"],
  "eyA6cyA6ciA6ayA6bSB8CgkJbGV0IHAgPSBbcywgciwgSW50ZWdlcihtKV07CgkJbGV0IGcgPSB1bmNoZWNrZWRMYWdnZWRGaWJvbmFjY2kocCwgaywgbmlsKTsKCQlnLnJlc2V0ITsKCQlnCgl9",
  sl.annotateFunction(function (_s, _r, _k, _m) {
    /* Statements */
    let _p = [_s, _r, _Integer_1(_m)];
    let _g = _uncheckedLaggedFibonacci_3(_p, _k, null);
    _resetInPlace_1(_g);
    return _g;
  }, ["s", "r", "k", "m"]),
], [
  ["LaggedFibonacci"],
  ["s", "r", "k"],
  "eyA6cyA6ciA6ayB8CgkJTGFnZ2VkRmlib25hY2NpKHMsIHIsIGssIDJMIF4gNjRMKQoJfQ==",
  sl.annotateFunction(function (_s, _r, _k) {
    /* Statements */
    return _LaggedFibonacci_4(_s, _r, _k, _circumflexAccent_2(2n, 64n));
  }, ["s", "r", "k"]),
]]);
