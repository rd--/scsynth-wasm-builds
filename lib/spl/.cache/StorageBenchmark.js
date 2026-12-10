_declareType_6("StorageBenchark", false, "StorageBenchmark", ["@Object"], [
  "count",
], null);
_declareMethodList_3(["StorageBenchark"], "StorageBenchmark", [[
  ["benchmark"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJhbmRvbSA9IFNvbVJhbmRvbSgpOwoJCXNlbGYuY291bnQgOj0gMDsKCQlzZWxmLmJ1aWxkVHJlZURlcHRoV2l0aCg3LCByYW5kb20pOwoJCXNlbGYuY291bnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _random = _SomRandom_0();
    _countMutateInPlace_2(_self, 0n);
    _buildTreeDepthWith_3(_self, 7n, _random);
    return _count_1(_self);
  }, ["self"]),
], [
  ["buildTreeDepthWith"],
  ["self", "depth", "random"],
  "eyA6c2VsZiA6ZGVwdGggOnJhbmRvbSB8CgkJc2VsZi5jb3VudCA6PSBzZWxmLmNvdW50ICsgMTsKCQkoZGVwdGggPSAxKS5pZiB7CgkJCUxpc3QocmFuZG9tLm5leHQgJSAxMCArIDEsIG5pbCkKCQl9IHsKCQkJeyA6aSB8CgkJCQlzZWxmLmJ1aWxkVHJlZURlcHRoV2l0aChkZXB0aCAtIDEsIHJhbmRvbSkKCQkJfS5hcnJheShbNF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _depth, _random) {
    /* Statements */
    _countMutateInPlace_2(_self, _plusSign_2(_count_1(_self), 1n));
    return _if_3(
      _equalsSign_2(_depth, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(
          _plusSign_2(_percentSign_2(_next_1(_random), 10n), 1n),
          null,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _array_2(
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _buildTreeDepthWith_3(
              _self,
              _hyphenMinus_2(_depth, 1n),
              _random,
            );
          }, ["i"]),
          [4n],
        );
      }, []),
    );
  }, ["self", "depth", "random"]),
]]);
_declareMethodList_3(["Void"], "StorageBenchmark", [[
  ["StorageBenchark"],
  [],
  "ewoJCW5ld1N0b3JhZ2VCZW5jaGFyaygpLmJlbmNobWFyawoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _benchmark_1(_newStorageBenchark_0());
  }, []),
]]);
