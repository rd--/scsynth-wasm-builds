_declareType_6("SomRandom", false, "SomRandom", ["@Object"], ["seed"], null);
_declareMethodList_3(["SomRandom"], "SomRandom", [[
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWVkIDo9ICgoc2VsZi5zZWVkICogMTMwOS4wKSArIDEzODQ5LjApLmJpdEFuZCg2NTUzNS4wKTsKCQlJbnRlZ2VyKHNlbGYuc2VlZCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _seedMutateInPlace_2(
      _self,
      _bitAnd_2(
        _plusSign_2(_asterisk_2(_seed_1(_self), 1309.0), 13849.0),
        65535.0,
      ),
    );
    return _Integer_1(_seed_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "SomRandom", [[
  ["SomRandom"],
  [],
  "ewoJCW5ld1NvbVJhbmRvbSgpLmluaXRpYWxpemVTbG90cyg3NDc1NS4wKQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_2(_newSomRandom_0(), 74755.0);
  }, []),
]]);
