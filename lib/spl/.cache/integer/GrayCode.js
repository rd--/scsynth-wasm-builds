_declareType_6("GrayCode", false, "GrayCode", ["@Object", "@Equal"], [
  "sequence",
  "alphabet",
], "List");
_declareMethodList_3(["GrayCode"], "GrayCode", [[
  ["isBeckettGrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZXF1ZW5jZS5pc0JlY2tldHRHcmF5Q29kZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBeckettGrayCode_1(_sequence_1(_self));
  }, ["self"]),
], [
  ["isCyclicGrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZXF1ZW5jZS5pc0N5Y2xpY0dyYXlDb2RlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isCyclicGrayCode_1(_sequence_1(_self));
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZXF1ZW5jZS5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_sequence_1(_self));
  }, ["self"]),
], [
  ["transitionSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZXF1ZW5jZS5ncmF5Q29kZVRyYW5zaXRpb25TZXF1ZW5jZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _grayCodeTransitionSequence_1(_sequence_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "GrayCode", [[
  ["GrayCode"],
  ["sequence", "alphabet"],
  "eyA6c2VxdWVuY2UgOmFscGhhYmV0IHwKCQl1bmNoZWNrZWRHcmF5Q29kZShzZXF1ZW5jZSwgYWxwaGFiZXQpCgl9",
  sl.annotateFunction(function (_sequence, _alphabet) {
    /* Statements */
    return _uncheckedGrayCode_2(_sequence, _alphabet);
  }, ["sequence", "alphabet"]),
], [
  ["GrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCUdyYXlDb2RlKHNlbGYuZ3JheUNvZGVGcm9tVHJhbnNpdGlvblNlcXVlbmNlKQoJCX0gewoJCQlHcmF5Q29kZShzZWxmLCBzZWxmLmFueU9uZS5udWIuc29ydCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _GrayCode_1(_grayCodeFromTransitionSequence_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _GrayCode_2(_self, _sort_1(_nub_1(_anyOne_1(_self))));
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Binary"], "GrayCode", [[
  ["GrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSAyIF4gc2VsZjsKCQlHcmF5Q29kZSgKCQkJMC50byhuIC0gMSkuZ3JheUVuY29kZS5pbnRlZ2VyRGlnaXRzKDIsIHNlbGYpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _circumflexAccent_2(2n, _self);
    return _GrayCode_1(
      _integerDigits_3(
        _grayEncode_1(_to_2(0n, _hyphenMinus_2(_n, 1n))),
        2n,
        _self,
      ),
    );
  }, ["self"]),
], [
  ["grayDecode"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IG47CgkJewoJCQluIDo9IG4uYml0U2hpZnRSaWdodCgxKTsKCQkJbiAhPSAwCgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIgOj0gYW5zd2VyLmJpdFhvcihuKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = _n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _n = _bitShiftRight_2(_n, 1n);
        return _exclamationMarkEqualsSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer = _bitXor_2(_answer, _n);
      }, []),
    );
    return _answer;
  }, ["n"]),
], [
  ["grayEncode"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJbGV0IGQgPSBuLmludGVnZXJEaWdpdHMoYik7CgkJbGV0IGsgPSBkLnNpemU7CgkJbGV0IHNoaWZ0ID0gMDsKCQlsZXQgZ3JheSA9IExpc3QoaywgbmlsKTsKCQkxLnRvRG8oaykgeyA6aSB8CgkJCWdyYXlbaV0gOj0gKGRbaV0gKyBzaGlmdCkgJSBiOwoJCQlzaGlmdCA6PSBzaGlmdCArIGIgLSBncmF5W2ldCgkJfTsKCQlncmF5LmZyb21EaWdpdHMoYikKCX0=",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _d = _integerDigits_2(_n, _b);
    let _k = _size_1(_d);
    let _shift = 0n;
    let _gray = _List_2(_k, null);
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        _putInPlace_3(
          _gray,
          _i,
          _percentSign_2(_plusSign_2(_at_2(_d, _i), _shift), _b),
        );
        return _shift = _hyphenMinus_2(
          _plusSign_2(_shift, _b),
          _at_2(_gray, _i),
        );
      }, ["i"]),
    );
    return _fromDigits_2(_gray, _b);
  }, ["n", "b"]),
], [
  ["grayEncode"],
  ["n"],
  "eyA6biB8CgkJbi5iaXRYb3Iobi5iaXRTaGlmdFJpZ2h0KDEpKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _bitXor_2(_n, _bitShiftRight_2(_n, 1n));
  }, ["n"]),
]]);
_declareMethodList_3(["List"], "GrayCode", [[
  ["grayCodeFromOneIndexedTransitionSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLm1heDsKCQlsZXQgdiA9IExpc3QoaywgMCk7CgkJbGV0IGMgPSBbdi5jb3B5XTsKCQlzZWxmLmFsbEJ1dExhc3REbyB7IDppIHwKCQkJdltpXSA6PSAxIC0gdltpXTsKCQkJYy5hZGQhKHYuY29weSkKCQl9OwoJCWMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _max_1(_self);
    let _v = _List_2(_k, 0n);
    let _c = [_copy_1(_v)];
    _allButLastDo_2(
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        _putInPlace_3(_v, _i, _hyphenMinus_2(1n, _at_2(_v, _i)));
        return _addInPlace_2(_c, _copy_1(_v));
      }, ["i"]),
    );
    return _c;
  }, ["self"]),
], [
  ["grayCodeFromTransitionSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taW4uY2FzZU9mKAoJCQlbCgkJCQkwTCAtPiB7IChzZWxmICsgMUwpLmdyYXlDb2RlRnJvbVRyYW5zaXRpb25TZXF1ZW5jZSB9LAoJCQkJMUwgLT4geyBzZWxmLmdyYXlDb2RlRnJvbU9uZUluZGV4ZWRUcmFuc2l0aW9uU2VxdWVuY2UgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_min_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _grayCodeFromTransitionSequence_1(_plusSign_2(_self, 1n));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _grayCodeFromOneIndexedTransitionSequence_1(_self);
        }, []),
      ),
    ]);
  }, ["self"]),
], [
  ["grayCodeTransitionSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJMi50byhuICsgMSkuY29sbGVjdCB7IDppIHwKCQkJKHNlbGYuYXRXcmFwKGkpIC0gc2VsZi5hdChpIC0gMSkpCgkJCS5kZXRlY3RJbmRleCB7IDp4IHwKCQkJCXggIT0gMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    return _collect_2(
      _to_2(2n, _plusSign_2(_n, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _detectIndex_2(
          _hyphenMinus_2(
            _atWrap_2(_self, _i),
            _at_2(_self, _hyphenMinus_2(_i, 1n)),
          ),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_x, 0n);
          }, ["x"]),
        );
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["isBeckettGrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JpbmFyeUN5Y2xpY0dyYXlDb2RlICYgewoJCQlzZWxmLmZpcnN0LmFsbFNhdGlzZnkoaXNaZXJvLzEpICYgewoJCQkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJCQlsZXQgayA9IChtIC0gMSkgLy8gMjsKCQkJCWxldCBkID0gMi50byhtKS5jb2xsZWN0IHsgOmkgfAoJCQkJCXNlbGZbaV0gLSBzZWxmW2kgLSAxXQoJCQkJfS5zb3J0T24hKG1pbi8xKS5hbGxCdXRMYXN0OwoJCQkJZC5maXJzdChrKS5hYnMgPSBkLmxhc3QoaykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isBinaryCyclicGrayCode_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _allSatisfy_2(_first_1(_self), _isZero_1),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
            let _m = _at_2(__SplVar1, 1n);
            let _n = _at_2(__SplVar1, 2n);
            let _k = _solidusSolidus_2(_hyphenMinus_2(_m, 1n), 2n);
            let _d = _allButLast_1(
              _sortOnInPlace_2(
                _collect_2(
                  _to_2(2n, _m),
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    return _hyphenMinus_2(
                      _at_2(_self, _i),
                      _at_2(_self, _hyphenMinus_2(_i, 1n)),
                    );
                  }, ["i"]),
                ),
                _min_1,
              ),
            );
            return _equalsSign_2(_abs_1(_first_2(_d, _k)), _last_2(_d, _k));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isBinaryCyclicGrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JpbmFyeUdyYXlDb2RlICYgewoJCQkoc2VsZi5sYXN0IC0gc2VsZi5maXJzdCkuc3VtLmFicyA9IDEKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isBinaryGrayCode_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _abs_1(_sum_1(_hyphenMinus_2(_last_1(_self), _first_1(_self)))),
          1n,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isBinaryGrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJKG0gPSAoMiBeIG4pKSAmIHsKCQkJc2VsZi5hbGxTYXRpc2Z5KGlzQml0VmVjdG9yLzEpICYgewoJCQkJMi50byhtKS5hbGxTYXRpc2Z5IHsgOmkgfAoJCQkJCShzZWxmW2ldIC0gc2VsZltpIC0gMV0pLnN1bS5hYnMgPSAxCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return _ampersand_2(
      _equalsSign_2(_m, _circumflexAccent_2(2n, _n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _allSatisfy_2(_self, _isBitVector_1),
          sl.annotateFunction(function () {
            /* Statements */
            return _allSatisfy_2(
              _to_2(2n, _m),
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _equalsSign_2(
                  _abs_1(
                    _sum_1(
                      _hyphenMinus_2(
                        _at_2(_self, _i),
                        _at_2(_self, _hyphenMinus_2(_i, 1n)),
                      ),
                    ),
                  ),
                  1n,
                );
              }, ["i"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isCyclicGrayCode"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJa2luZC5jYXNlT2YoCgkJCVsKCQkJCSdCaW5hcnknIC0+IHsgc2VsZi5pc0JpbmFyeUN5Y2xpY0dyYXlDb2RlIH0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Binary",
        sl.annotateFunction(function () {
          /* Statements */
          return _isBinaryCyclicGrayCode_1(_self);
        }, []),
      ),
    ]);
  }, ["self", "kind"]),
], [
  ["isCyclicGrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKysgW3NlbGYuZmlyc3RdKS5pc0dyYXlDb2RlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGrayCode_1(_plusSignPlusSign_2(_self, [_first_1(_self)]));
  }, ["self"]),
], [
  ["isGrayCode"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJa2luZC5jYXNlT2YoCgkJCVsKCQkJCSdCaW5hcnknIC0+IHsgc2VsZi5pc0JpbmFyeUdyYXlDb2RlIH0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Binary",
        sl.annotateFunction(function () {
          /* Statements */
          return _isBinaryGrayCode_1(_self);
        }, []),
      ),
    ]);
  }, ["self", "kind"]),
], [
  ["isGrayCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJc2VsZi5kaWZmZXJlbmNlcy5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJZWFjaC5jb3VudChpc05vblplcm8vMSkgPSAxCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _differences_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_count_2(_each, _isNonZero_1), 1n);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "GrayCode", [[
  ["savageWinklerAlgorithm"],
  ["n"],
  "eyA6biB8CgkJKG4gPCAwTCkuaWZUcnVlIHsKCQkJbi5lcnJvcignc2F2YWdlV2lua2xlckFsZ29yaXRobScpCgkJfTsKCQkwTC50byhuIC0gMUwpLmNvbGxlY3QgeyA6aiB8CgkJCXNhdmFnZVdpbmtsZXJBbGdvcml0aG1TdWJwYXRoKG4sIGopCgkJfS5jYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    _ifTrue_2(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "savageWinklerAlgorithm");
      }, []),
    );
    return _catenate_1(
      _collect_2(
        _to_2(0n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_j) {
          /* Statements */
          return _savageWinklerAlgorithmSubpath_2(_n, _j);
        }, ["j"]),
      ),
    );
  }, ["n"]),
], [
  ["savageWinklerAlgorithmSubpath"],
  ["n", "j"],
  "eyA6biA6aiB8CgkJbGV0IHBpRnVuY3Rpb24gPSB7IDpuIHwKCQkJKG4gPD0gMUwpLmlmIHsKCQkJCVsxTF0KCQkJfSB7CgkJCQlsZXQgeCA9IHBpRnVuY3Rpb24obiAtIDFMKSArKyBbbl07CgkJCQlsZXQgeSA9IHguYXRBbGwoeCk7CgkJCQlsZXQgeiA9IHkucm90YXRlUmlnaHQoMUwpOwoJCQkJegoJCQl9CgkJfTsKCQlsZXQgcCA9IHsgOm4gOmogOnJldmVyc2UgfAoJCQkoCgkJCQluID0gMUwgJiB7CgkJCQkJaiA9IDBMCgkJCQl9CgkJCSkuaWYgewoJCQkJcmV2ZXJzZS5ub3QuaWYgewoJCQkJCVswTDsgMUxdCgkJCQl9IHsKCQkJCQlbMUw7IDBMXQoJCQkJfQoJCQl9IHsKCQkJCSgKCQkJCQlqID49IDBMICYgewoJCQkJCQlqIDwgbgoJCQkJCX0KCQkJCSkuaWYgewoJCQkJCWxldCByID0gW107CgkJCQkJbGV0IG8gPSBwaUZ1bmN0aW9uKG4gLSAxTCk7CgkJCQkJcmV2ZXJzZS5ub3QuaWYgewoJCQkJCQlwKG4gLSAxTCwgaiAtIDFMLCBmYWxzZSkuZG8geyA6eCB8CgkJCQkJCQlsZXQgdCA9IFsxTF0gKysgeC5hdEFsbChvKTsKCQkJCQkJCXIuYWRkISh0KQoJCQkJCQl9OwoJCQkJCQlwKG4gLSAxTCwgaiwgZmFsc2UpLmRvIHsgOnggfAoJCQkJCQkJbGV0IHQgPSBbMExdICsrIHg7CgkJCQkJCQlyLmFkZCEodCkKCQkJCQkJfQoJCQkJCX0gewoJCQkJCQlwKG4gLSAxTCwgaiwgdHJ1ZSkuZG8geyA6eCB8CgkJCQkJCQlsZXQgdCA9IFswTF0gKysgeDsKCQkJCQkJCXIuYWRkISh0KQoJCQkJCQl9OwoJCQkJCQlwKG4gLSAxTCwgaiAtIDFMLCB0cnVlKS5kbyB7IDp4IHwKCQkJCQkJCWxldCB0ID0gWzFMXSArKyB4LmF0QWxsKG8pOwoJCQkJCQkJci5hZGQhKHQpCgkJCQkJCX0KCQkJCQl9OwoJCQkJCXIKCQkJCX0gewoJCQkJCVtdCgkJCQl9CgkJCX0KCQl9OwoJCWouaXNFdmVuLmlmIHsKCQkJcChuLCBqLCBmYWxzZSkKCQl9IHsKCQkJcChuLCBqLCB0cnVlKQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _j) {
    /* Statements */
    let _piFunction_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return [1n];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _x = _plusSignPlusSign_2(_piFunction_1(_hyphenMinus_2(_n, 1n)), [
            _n,
          ]);
          let _y = _atAll_2(_x, _x);
          let _z = _rotateRight_2(_y, 1n);
          return _z;
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_piFunction_1, 1, "Initializer: _piFunction_1");
    let _p_3 = sl.annotateFunction(function (_n, _j, _reverse) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_j, 0n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _not_1(_reverse),
            sl.annotateFunction(function () {
              /* Statements */
              return [[0n], [1n]];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return [[1n], [0n]];
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _ampersand_2(
              _greaterThanSignEqualsSign_2(_j, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSign_2(_j, _n);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              let _r = [];
              let _o = _piFunction_1(_hyphenMinus_2(_n, 1n));
              _if_3(
                _not_1(_reverse),
                sl.annotateFunction(function () {
                  /* Statements */
                  _do_2(
                    _p_3(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_j, 1n), false),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      let _t = _plusSignPlusSign_2([1n], _atAll_2(_x, _o));
                      return _addInPlace_2(_r, _t);
                    }, ["x"]),
                  );
                  return _do_2(
                    _p_3(_hyphenMinus_2(_n, 1n), _j, false),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      let _t = _plusSignPlusSign_2([0n], _x);
                      return _addInPlace_2(_r, _t);
                    }, ["x"]),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  _do_2(
                    _p_3(_hyphenMinus_2(_n, 1n), _j, true),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      let _t = _plusSignPlusSign_2([0n], _x);
                      return _addInPlace_2(_r, _t);
                    }, ["x"]),
                  );
                  return _do_2(
                    _p_3(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_j, 1n), true),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      let _t = _plusSignPlusSign_2([1n], _atAll_2(_x, _o));
                      return _addInPlace_2(_r, _t);
                    }, ["x"]),
                  );
                }, []),
              );
              return _r;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return [];
            }, []),
          );
        }, []),
      );
    }, ["n", "j", "reverse"]);
    sl.splArityCheck(_p_3, 3, "Initializer: _p_3");
    return _if_3(
      _isEven_1(_j),
      sl.annotateFunction(function () {
        /* Statements */
        return _p_3(_n, _j, false);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _p_3(_n, _j, true);
      }, []),
    );
  }, ["n", "j"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "GrayCode", [[
  ["binaryReflectedGrayCode"],
  ["n"],
  "eyA6biB8CgkJMEwudG8oKDJMIF4gbikgLSAxTCkuY29sbGVjdCB7IDppIHwKCQkJaS5ncmF5RW5jb2RlLmludGVnZXJEaWdpdHMoMkwsIG4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(
      _to_2(0n, _hyphenMinus_2(_circumflexAccent_2(2n, _n), 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _integerDigits_3(_grayEncode_1(_i), 2n, _n);
      }, ["i"]),
    );
  }, ["n"]),
]]);
_declareMethodList_3(["List"], "GrayCode", [[
  ["mixedRadixGrayCode"],
  ["bases"],
  "eyA6YmFzZXMgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQliYXNlcy5taXhlZFJhZGl4R3JheUNvZGVEbyB7IDplYWNoIDp1bnVzZWQgfAoJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_bases) {
    /* Statements */
    let _answer = [];
    _mixedRadixGrayCodeDo_2(
      _bases,
      sl.annotateFunction(function (_each, _unused) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each", "unused"]),
    );
    return _answer;
  }, ["bases"]),
], [
  ["mixedRadixGrayCodeDo"],
  ["bases", "receive/2"],
  "eyA6YmFzZXMgOnJlY2VpdmUvMiB8CgkJLyogaHR0cHM6Ly93d3cuc29jcy51b2d1ZWxwaC5jYS9+c2F3YWRhL3BhcGVycy9SU0cucGRmICovCgkJbGV0IG4gPSBiYXNlcy5zaXplOwoJCWxldCB3b3JkID0gTGlzdChuLCAwTCk7CgkJbGV0IGZvY3VzID0gWzFMIC4uIG4gKyAxTF07CgkJbGV0IHN0YXJ0ID0gTGlzdChuLCAwTCk7CgkJcmVjZWl2ZSh3b3JkLCBuaWwpOwoJCXsKCQkJZm9jdXNbMUxdIDw9IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBpbmRleCA9IGZvY3VzWzFMXTsKCQkJZm9jdXNbMUxdIDo9IDFMOwoJCQkod29yZFtpbmRleF0gPSBzdGFydFtpbmRleF0pLmlmIHsKCQkJCSgKCQkJCQliYXNlc1tpbmRleF0gPSAyTCAmIHsKCQkJCQkJc3RhcnRbaW5kZXhdID0gMUwKCQkJCQl9CgkJCQkpLmlmIHsKCQkJCQl3b3JkW2luZGV4XSA6PSAwTAoJCQkJfSB7CgkJCQkJd29yZFtpbmRleF0gOj0gYmFzZXNbaW5kZXhdIC0gMUwKCQkJCX0KCQkJfSB7CgkJCQkoCgkJCQkJd29yZFtpbmRleF0gPSAyTCAmIHsKCQkJCQkJc3RhcnRbaW5kZXhdID0gMUwKCQkJCQl9CgkJCQkpLmlmIHsKCQkJCQl3b3JkW2luZGV4XSA6PSB3b3JkW2luZGV4XSAtIDJMCgkJCQl9IHsKCQkJCQl3b3JkW2luZGV4XSA6PSB3b3JkW2luZGV4XSAtIDFMCgkJCQl9CgkJCX07CgkJCXJlY2VpdmUod29yZCwgaW5kZXgpOwoJCQkod29yZFtpbmRleF0gPSAoMUwgLSBzdGFydFtpbmRleF0pKS5pZlRydWUgewoJCQkJc3RhcnRbaW5kZXhdIDo9IHdvcmRbaW5kZXhdOwoJCQkJZm9jdXNbaW5kZXhdIDo9IGZvY3VzW2luZGV4ICsgMUxdOwoJCQkJZm9jdXNbaW5kZXggKyAxTF0gOj0gaW5kZXggKyAxTAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_bases, _receive_2) {
    sl.splArityCheck(
      _receive_2,
      2,
      "Function definition: _bases, _receive_2",
    ); /* Statements */
    let _n = _size_1(_bases);
    let _word = _List_2(_n, 0n);
    let _focus = _listRange_2(1n, _plusSign_2(_n, 1n));
    let _start = _List_2(_n, 0n);
    _receive_2(_word, null);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_at_2(_focus, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _at_2(_focus, 1n);
        _putInPlace_3(_focus, 1n, 1n);
        _if_3(
          _equalsSign_2(_at_2(_word, _index), _at_2(_start, _index)),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_bases, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_word, _index, 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_bases, _index), 1n),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 2n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 1n),
                );
              }, []),
            );
          }, []),
        );
        _receive_2(_word, _index);
        return _ifTrue_2(
          _equalsSign_2(
            _at_2(_word, _index),
            _hyphenMinus_2(1n, _at_2(_start, _index)),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_start, _index, _at_2(_word, _index));
            _putInPlace_3(
              _focus,
              _index,
              _at_2(_focus, _plusSign_2(_index, 1n)),
            );
            return _putInPlace_3(
              _focus,
              _plusSign_2(_index, 1n),
              _plusSign_2(_index, 1n),
            );
          }, []),
        );
      }, []),
    );
  }, ["bases", "receive/2"]),
]]);
