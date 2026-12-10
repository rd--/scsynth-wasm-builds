_declareType_6("PermuteBenchmark", false, "PermuteBenchmark", ["@Object"], [
  "count",
  "v",
], null);
_declareMethodList_3(["PermuteBenchmark"], "PermuteBenchmark", [[
  ["benchmark"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudCA6PSAwOwoJCXNlbGYudiA6PSBbMCwgMCwgMCwgMCwgMCwgMF07CgkJc2VsZi5wZXJtdXRlKDYpOwoJCXNlbGYuY291bnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _countMutateInPlace_2(_self, 0n);
    _vMutateInPlace_2(_self, [0n, 0n, 0n, 0n, 0n, 0n]);
    _permute_2(_self, 6n);
    return _count_1(_self);
  }, ["self"]),
], [
  ["permute"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3VudCA6PSBzZWxmLmNvdW50ICsgMTsKCQkobiAhPSAwKS5pZlRydWUgewoJCQlzZWxmLnBlcm11dGUobiAtIDEpOwoJCQluLnRvQnlEbygxLCAtMSkgeyA6aSB8CgkJCQlzZWxmLnN3YXBXaXRoKG4saSk7CgkJCQlzZWxmLnBlcm11dGUobiAtIDEpOwoJCQkJc2VsZi5zd2FwV2l0aChuLGkpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    _countMutateInPlace_2(_self, _plusSign_2(_count_1(_self), 1n));
    return _ifTrue_2(
      _exclamationMarkEqualsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _permute_2(_self, _hyphenMinus_2(_n, 1n));
        return _toByDo_4(
          _n,
          1n,
          -1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            _swapWith_3(_self, _n, _i);
            _permute_2(_self, _hyphenMinus_2(_n, 1n));
            return _swapWith_3(_self, _n, _i);
          }, ["i"]),
        );
      }, []),
    );
  }, ["self", "n"]),
], [
  ["swapWith"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJbGV0IHRtcCA9IHNlbGYudltpXTsKCQlzZWxmLnZbaV0gOj0gc2VsZi52W2pdOwoJCXNlbGYudltqXSA6PSB0bXAKCX0=",
  sl.annotateFunction(function (_self, _i, _j) {
    /* Statements */
    let _tmp = _at_2(_v_1(_self), _i);
    _putInPlace_3(_v_1(_self), _i, _at_2(_v_1(_self), _j));
    return _putInPlace_3(_v_1(_self), _j, _tmp);
  }, ["self", "i", "j"]),
], [
  ["verifyResult"],
  ["self", "result"],
  "eyA6c2VsZiA6cmVzdWx0IHwKCQlyZXN1bHQgPSA4NjYwCgl9",
  sl.annotateFunction(function (_self, _result) {
    /* Statements */
    return _equalsSign_2(_result, 8660n);
  }, ["self", "result"]),
]]);
_declareMethodList_3(["Void"], "PermuteBenchmark", [[
  ["PermuteBenchmark"],
  [],
  "ewoJCW5ld1Blcm11dGVCZW5jaG1hcmsoKS5iZW5jaG1hcmsKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _benchmark_1(_newPermuteBenchmark_0());
  }, []),
]]);
