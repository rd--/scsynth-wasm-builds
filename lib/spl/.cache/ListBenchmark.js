_declareType_6("ListElement", false, "ListBenchmark", ["@Object"], [
  "value",
  "next",
], null);
_declareMethodList_3(["ListElement"], "ListBenchmark", [[
  ["isShorterThan"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCWxldCB4ID0gc2VsZjsKCQlsZXQgeSA9IG90aGVyOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQl7CgkJCQl5LmlzTmlsCgkJCX0ud2hpbGVGYWxzZSB7CgkJCQl4LmlzTmlsLmlmVHJ1ZSB7CgkJCQkJdHJ1ZS5yZXR1cm4KCQkJCX07CgkJCQl4IDo9IHgubmV4dDsKCQkJCXkgOj0geS5uZXh0CgkJCX07CgkJCWZhbHNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    let _x = _self;
    let _y = _other;
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _whileFalse_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isNil_1(_y);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _ifTrue_2(
            _isNil_1(_x),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(true);
            }, []),
          );
          _x = _next_1(_x);
          return _y = _next_1(_y);
        }, []),
      );
      return false;
    }, ["return/1"]));
  }, ["self", "other"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXh0LmlzTmlsLmlmIHsKCQkJMUwKCQl9IHsKCQkJMUwgKyBzZWxmLm5leHQubGVuZ3RoCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNil_1(_next_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(1n, _length_1(_next_1(_self)));
      }, []),
    );
  }, ["self"]),
], [
  ["talkWith"],
  ["self", "y", "z"],
  "eyA6c2VsZiA6eSA6eiB8CgkJeS5pc1Nob3J0ZXJUaGFuKHNlbGYpLmlmIHsKCQkJdGFsa1dpdGgoCgkJCQl0YWxrV2l0aChzZWxmLm5leHQsIHksIHopLAoJCQkJdGFsa1dpdGgoeS5uZXh0LCB6LCBzZWxmKSwKCQkJCXRhbGtXaXRoKHoubmV4dCwgc2VsZiwgeSkKCQkJKQoJCX0gewoJCQl6CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _y, _z) {
    /* Statements */
    return _if_3(
      _isShorterThan_2(_y, _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _talkWith_3(
          _talkWith_3(_next_1(_self), _y, _z),
          _talkWith_3(_next_1(_y), _z, _self),
          _talkWith_3(_next_1(_z), _self, _y),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _z;
      }, []),
    );
  }, ["self", "y", "z"]),
]]);
_declareMethodList_3(["Integer"], "ListBenchmark", [[
  ["ListElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3TGlzdEVsZW1lbnQoKS5pbml0aWFsaXplU2xvdHMoc2VsZiwgbmlsKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_3(_newListElement_0(), _self, null);
  }, ["self"]),
], [
  ["makeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAwTCkuaWYgewoJCQluaWwKCQl9IHsKCQkJbGV0IGUgPSBMaXN0RWxlbWVudChzZWxmKTsKCQkJZS5uZXh0IDo9IG1ha2VMaXN0KHNlbGYgLSAxTCk7CgkJCWUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _e = _ListElement_1(_self);
        _nextMutateInPlace_2(_e, _makeList_1(_hyphenMinus_2(_self, 1n)));
        return _e;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "ListBenchmark", [[
  ["listBenchmark"],
  [],
  "ewoJCXRhbGtXaXRoKAoJCQltYWtlTGlzdCgxNUwpLAoJCQltYWtlTGlzdCgxMEwpLAoJCQltYWtlTGlzdCg2TCkKCQkpCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _talkWith_3(_makeList_1(15n), _makeList_1(10n), _makeList_1(6n));
  }, []),
]]);
