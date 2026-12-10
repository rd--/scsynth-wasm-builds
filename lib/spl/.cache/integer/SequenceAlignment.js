_declareMethodList_3(["@Sequence"], "SequenceAlignment", [[
  ["contiguousSubsequences"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJc2VsZi5zdWJzdHJpbmdzLnNlbGVjdCB7IDplYWNoIHwKCQkJbGV0IGsgPSBlYWNoLnNpemU7CgkJCWsgPiAxICYgeyBrICE9IG4gfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    return _select_2(
      _substrings_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _k = _size_1(_each);
        return _ampersand_2(
          _greaterThanSign_2(_k, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_k, _n);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["includesScatteredSubsequence"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkxLnRvKHNlbGYuc2l6ZSkucG93ZXJTZXREbyB7IDplYWNoIHwKCQkJCWVhY2guaXNBcml0aG1ldGljUHJvZ3Jlc3Npb24oMSwgaXNFcXVhbC8yKS5pZkZhbHNlIHsKCQkJCQkoc2VsZi5hdEFsbChlYWNoKSA9IGFMaXN0KS5pZlRydWUgewoJCQkJCQl0cnVlLnJldHVybgoJCQkJCX0KCQkJCX0KCQkJfTsKCQkJZmFsc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _powerSetDo_2(
        _to_2(1n, _size_1(_self)),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifFalse_2(
            _isArithmeticProgression_3(_each, 1n, _isEqual_2),
            sl.annotateFunction(function () {
              /* Statements */
              return _ifTrue_2(
                _equalsSign_2(_atAll_2(_self, _each), _aList),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(true);
                }, []),
              );
            }, []),
          );
        }, ["each"]),
      );
      return false;
    }, ["return/1"]));
  }, ["self", "aList"]),
], [
  ["includesSubsequence"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlsZXQgaSA9IDE7CgkJCWFMaXN0LmRvIHsgOmVhY2ggfAoJCQkJaSA6PSBzZWxmLmluZGV4T2ZTdGFydGluZ0F0QnkoZWFjaCwgaSwgaXNFcXVhbC8yKTsKCQkJCShpID0gMCkuaWZUcnVlIHsKCQkJCQlmYWxzZS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJdHJ1ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _i = 1n;
      _do_2(
        _aList,
        sl.annotateFunction(function (_each) {
          /* Statements */
          _i = _indexOfStartingAtBy_4(_self, _each, _i, _isEqual_2);
          return _ifTrue_2(
            _equalsSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
          );
        }, ["each"]),
      );
      return true;
    }, ["return/1"]));
  }, ["self", "aList"]),
], [
  ["includesSubstring"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBuID0gc2VsZi5zaXplOwoJCWxldCBrID0gYUxpc3Quc2l6ZTsKCQkoayA9IDApLmlmIHsKCQkJdHJ1ZQoJCX0gewoJCQlsZXQgYyA9IGFMaXN0LmZpcnN0OwoJCQlzZWxmLmluZGljZXNPZihjKS5hbnlTYXRpc2Z5IHsgOmkgfAoJCQkJKGkgKyBrIC0gMSkgPD0gbiAmIHsKCQkJCQkxLnRvKGspLmFsbFNhdGlzZnkgeyA6aiB8CgkJCQkJCXNlbGZbaSArIGogLSAxXSA9IGFMaXN0W2pdCgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _n = _size_1(_self);
    let _k = _size_1(_aList);
    return _if_3(
      _equalsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _first_1(_aList);
        return _anySatisfy_2(
          _indicesOf_2(_self, _c),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _ampersand_2(
              _lessThanSignEqualsSign_2(
                _hyphenMinus_2(_plusSign_2(_i, _k), 1n),
                _n,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _allSatisfy_2(
                  _to_2(1n, _k),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    return _equalsSign_2(
                      _at_2(_self, _hyphenMinus_2(_plusSign_2(_i, _j), 1n)),
                      _at_2(_aList, _j),
                    );
                  }, ["j"]),
                );
              }, []),
            );
          }, ["i"]),
        );
      }, []),
    );
  }, ["self", "aList"]),
], [
  ["increasingSubsequenceList"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCShzZWxmLnNpemUgPCAyKS5pZiB7CgkJCVtzZWxmXQoJCX0gewoJCQlsZXQgaW5jcmVhc2luZyA9IHsgOmRvbmUgOnJlbWFpbmluZyB8CgkJCQlyZW1haW5pbmcuaXNFbXB0eS5pZiB7CgkJCQkJW2RvbmVdCgkJCQl9IHsKCQkJCQlhRnVuY3Rpb24oZG9uZS5sYXN0LCByZW1haW5pbmcuZmlyc3QpLmlmIHsKCQkJCQkJaW5jcmVhc2luZygKCQkJCQkJCWRvbmUgKysgW3JlbWFpbmluZy5maXJzdF0sCgkJCQkJCQlyZW1haW5pbmcuYWxsQnV0Rmlyc3QKCQkJCQkJKQoJCQkJCX0gewoJCQkJCQlbXQoJCQkJCX0gKysgaW5jcmVhc2luZyhkb25lLCByZW1haW5pbmcuYWxsQnV0Rmlyc3QpCgkJCQl9CgkJCX07CgkJCTEudG8oc2VsZi5zaXplKS5jb2xsZWN0Q2F0ZW5hdGUgeyA6aSB8CgkJCQlpbmNyZWFzaW5nKHNlbGYuZmlyc3QoaSkubGFzdCgxKSwgc2VsZi5kcm9wKGkpKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _lessThanSign_2(_size_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_self];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _increasing_2 = sl.annotateFunction(function (_done, _remaining) {
          /* Statements */
          return _if_3(
            _isEmpty_1(_remaining),
            sl.annotateFunction(function () {
              /* Statements */
              return [_done];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSignPlusSign_2(
                _if_3(
                  _aFunction_2(_last_1(_done), _first_1(_remaining)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _increasing_2(
                      _plusSignPlusSign_2(_done, [_first_1(_remaining)]),
                      _allButFirst_1(_remaining),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return [];
                  }, []),
                ),
                _increasing_2(_done, _allButFirst_1(_remaining)),
              );
            }, []),
          );
        }, ["done", "remaining"]);
        sl.splArityCheck(_increasing_2, 2, "Initializer: _increasing_2");
        return _collectCatenate_2(
          _to_2(1n, _size_1(_self)),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _increasing_2(
              _last_2(_first_2(_self, _i), 1n),
              _drop_2(_self, _i),
            );
          }, ["i"]),
        );
      }, []),
    );
  }, ["self", "aFunction/2"]),
], [
  ["increasingSubsequenceList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNyZWFzaW5nU3Vic2VxdWVuY2VMaXN0KHByZWNlZGVzLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _increasingSubsequenceList_2(_self, _precedes_2);
  }, ["self"]),
], [
  ["indexOfSubstring"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYuaW5kZXhPZlN1YnN0cmluZ1N0YXJ0aW5nQXQoYUxpc3QsIDEpCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _indexOfSubstringStartingAt_3(_self, _aList, 1n);
  }, ["self", "aList"]),
], [
  ["indexOfSubstringStartingAt"],
  ["self", "aList", "start"],
  "eyA6c2VsZiA6YUxpc3QgOnN0YXJ0IHwKCQlsZXQgayA9IGFMaXN0LnNpemU7CgkJKGsgPSAwKS5pZiB7CgkJCTAKCQl9IHsKCQkJbGV0IGZpcnN0ID0gYUxpc3RbMV07CgkJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkJc3RhcnQubWF4KDEpLnRvRG8oc2VsZi5zaXplIC0gayArIDEpIHsgOnN0YXJ0SW5kZXggfAoJCQkJCShzZWxmW3N0YXJ0SW5kZXhdID0gZmlyc3QpLmlmVHJ1ZSB7CgkJCQkJCWxldCBpbmRleCA9IDI7CgkJCQkJCXsKCQkJCQkJCWluZGV4IDw9IGsgJiB7CgkJCQkJCQkJc2VsZltzdGFydEluZGV4ICsgaW5kZXggLSAxXSA9IGFMaXN0W2luZGV4XQoJCQkJCQkJfQoJCQkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJCQlpbmRleCA6PSBpbmRleCArIDEKCQkJCQkJfTsKCQkJCQkJKGluZGV4IDw9IGspLmlmRmFsc2UgewoJCQkJCQkJc3RhcnRJbmRleC5yZXR1cm4KCQkJCQkJfQoJCQkJCX0KCQkJCX07CgkJCQkwCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aList, _start) {
    /* Statements */
    let _k = _size_1(_aList);
    return _if_3(
      _equalsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _first = _at_2(_aList, 1n);
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          ); /* Statements */
          _toDo_3(
            _max_2(_start, 1n),
            _plusSign_2(_hyphenMinus_2(_size_1(_self), _k), 1n),
            sl.annotateFunction(function (_startIndex) {
              /* Statements */
              return _ifTrue_2(
                _equalsSign_2(_at_2(_self, _startIndex), _first),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _index = 2n;
                  _whileTrue_2(
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _ampersand_2(
                        _lessThanSignEqualsSign_2(_index, _k),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _equalsSign_2(
                            _at_2(
                              _self,
                              _hyphenMinus_2(
                                _plusSign_2(_startIndex, _index),
                                1n,
                              ),
                            ),
                            _at_2(_aList, _index),
                          );
                        }, []),
                      );
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _index = _plusSign_2(_index, 1n);
                    }, []),
                  );
                  return _ifFalse_2(
                    _lessThanSignEqualsSign_2(_index, _k),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _return_1(_startIndex);
                    }, []),
                  );
                }, []),
              );
            }, ["startIndex"]),
          );
          return 0n;
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "aList", "start"]),
], [
  ["indicesOfSubsequence"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxLnRvKHNlbGYuc2l6ZSkucG93ZXJTZXREbyB7IDplYWNoIHwKCQkJKHNlbGYuYXRBbGwoZWFjaCkgPSBhTGlzdCkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2gpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _answer = [];
    _powerSetDo_2(
      _to_2(1n, _size_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_atAll_2(_self, _each), _aList),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aList"]),
], [
  ["indicesOfSubstring"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYuaW5kaWNlc09mU3Vic3RyaW5nU3RhcnRpbmdBdChhTGlzdCwgMSkKCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _indicesOfSubstringStartingAt_3(_self, _aList, 1n);
  }, ["self", "aList"]),
], [
  ["indicesOfSubstringStartingAt"],
  ["self", "aList", "initialIndex"],
  "eyA6c2VsZiA6YUxpc3QgOmluaXRpYWxJbmRleCB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBpbmRleCA9IGluaXRpYWxJbmRleCAtIDE7CgkJewoJCQlpbmRleCA6PSBzZWxmLmluZGV4T2ZTdWJzdHJpbmdTdGFydGluZ0F0KGFMaXN0LCBpbmRleCArIDEpOwoJCQlpbmRleCA9IDAKCQl9LndoaWxlRmFsc2UgewoJCQlhbnN3ZXIuYWRkIShpbmRleCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aList, _initialIndex) {
    /* Statements */
    let _answer = [];
    let _index = _hyphenMinus_2(_initialIndex, 1n);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        _index = _indexOfSubstringStartingAt_3(
          _self,
          _aList,
          _plusSign_2(_index, 1n),
        );
        return _equalsSign_2(_index, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _index);
      }, []),
    );
    return _answer;
  }, ["self", "aList", "initialIndex"]),
], [
  ["longestCommonPrefix"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJdS5jb3B5RnJvbVRvKDEsIGxvbmdlc3RDb21tb25QcmVmaXhTaXplKHUsIHYpKQoJfQ==",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _copyFromTo_3(_u, 1n, _longestCommonPrefixSize_2(_u, _v));
  }, ["u", "v"]),
], [
  ["longestCommonPrefixSize"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IG4gPSBtaW4odS5zaXplLCB2LnNpemUpOwoJCWxldCBrID0gMTsKCQl7IGsgLSAxIDwgbiAmIHsgdVtrXSA9IHZba10gfSB9LndoaWxlVHJ1ZSB7CgkJCWsgOj0gayArIDEKCQl9OwoJCWsgLSAxCgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _n = _min_2(_size_1(_u), _size_1(_v));
    let _k = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_hyphenMinus_2(_k, 1n), _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_at_2(_u, _k), _at_2(_v, _k));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _hyphenMinus_2(_k, 1n);
  }, ["u", "v"]),
], [
  ["longestCommonSubsequence"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IG0gPSBhLnNpemUgKyAxOwoJCWxldCBuID0gYi5zaXplICsgMTsKCQlsZXQgbGVuZ3RocyA9IFttLCBuXS56ZXJvTWF0cml4OwoJCWxldCBhbnN3ZXIgPSBbXTsKCQlhLndpdGhJbmRleENvbGxlY3QgeyA6eCA6aSB8CgkJCWIud2l0aEluZGV4Q29sbGVjdCB7IDp5IDpqIHwKCQkJCSh4ID0geSkuaWYgewoJCQkJCWxlbmd0aHNbaSArIDFdW2ogKyAxXSA6PSBsZW5ndGhzW2ldW2pdICsgMQoJCQkJfSB7CgkJCQkJbGVuZ3Roc1tpICsgMV1baiArIDFdIDo9IGxlbmd0aHNbaSArIDFdW2pdLm1heChsZW5ndGhzW2ldW2ogKyAxXSkKCQkJCX0KCQkJfQoJCX07CgkJewoJCQkobSA+IDEpICYmIChuID4gMSkKCQl9LndoaWxlVHJ1ZSB7CgkJCShsZW5ndGhzW21dW25dID0gbGVuZ3Roc1ttIC0gMV1bbl0pLmlmIHsKCQkJCW0gOj0gbSAtIDEKCQkJfSB7CgkJCQkobGVuZ3Roc1ttXVtuXSA9IGxlbmd0aHNbbV1bbiAtICAxXSkuaWYgewoJCQkJCW4gOj0gbiAtIDEKCQkJCX0gewoJCQkJCShhW20gLSAxXSA9IGJbbiAtIDFdKS5pZkZhbHNlIHsKCQkJCQkJJ0BTZXF1ZW5jZT4+bG9uZ2VzdENvbW1vblN1YnNlcXVlbmNlOiBlcnJvcj8nLmVycm9yCgkJCQkJfTsKCQkJCQlhbnN3ZXIuYWRkRmlyc3QhKGFbbSAtIDFdKTsKCQkJCQltIDo9IG0gLSAxOwoJCQkJCW4gOj0gbiAtIDEKCQkJCX0KCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _m = _plusSign_2(_size_1(_a), 1n);
    let _n = _plusSign_2(_size_1(_b), 1n);
    let _lengths = _zeroMatrix_1([_m, _n]);
    let _answer = [];
    _withIndexCollect_2(
      _a,
      sl.annotateFunction(function (_x, _i) {
        /* Statements */
        return _withIndexCollect_2(
          _b,
          sl.annotateFunction(function (_y, _j) {
            /* Statements */
            return _if_3(
              _equalsSign_2(_x, _y),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_lengths, _plusSign_2(_i, 1n)),
                  _plusSign_2(_j, 1n),
                  _plusSign_2(_at_2(_at_2(_lengths, _i), _j), 1n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_lengths, _plusSign_2(_i, 1n)),
                  _plusSign_2(_j, 1n),
                  _max_2(
                    _at_2(_at_2(_lengths, _plusSign_2(_i, 1n)), _j),
                    _at_2(_at_2(_lengths, _i), _plusSign_2(_j, 1n)),
                  ),
                );
              }, []),
            );
          }, ["y", "j"]),
        );
      }, ["x", "i"]),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersandAmpersand_2(
          _greaterThanSign_2(_m, 1n),
          _greaterThanSign_2(_n, 1n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(
            _at_2(_at_2(_lengths, _m), _n),
            _at_2(_at_2(_lengths, _hyphenMinus_2(_m, 1n)), _n),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _m = _hyphenMinus_2(_m, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(
                _at_2(_at_2(_lengths, _m), _n),
                _at_2(_at_2(_lengths, _m), _hyphenMinus_2(_n, 1n)),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _n = _hyphenMinus_2(_n, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _ifFalse_2(
                  _equalsSign_2(
                    _at_2(_a, _hyphenMinus_2(_m, 1n)),
                    _at_2(_b, _hyphenMinus_2(_n, 1n)),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_1(
                      "@Sequence>>longestCommonSubsequence: error?",
                    );
                  }, []),
                );
                _addFirstInPlace_2(_answer, _at_2(_a, _hyphenMinus_2(_m, 1n)));
                _m = _hyphenMinus_2(_m, 1n);
                return _n = _hyphenMinus_2(_n, 1n);
              }, []),
            );
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["a", "b"]),
], [
  ["longestCommonSubstring"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBjb21tb24gPSBzZWxmLmxvbmdlc3RDb21tb25TdWJzdHJpbmdMaXN0KGFMaXN0KTsKCQljb21tb24uaXNFbXB0eS5pZiB7CgkJCVtdCgkJfSB7CgkJCWNvbW1vbi5maXJzdAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _common = _longestCommonSubstringList_2(_self, _aList);
    return _if_3(
      _isEmpty_1(_common),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _first_1(_common);
      }, []),
    );
  }, ["self", "aList"]),
], [
  ["longestCommonSubstringList"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBmaW5kID0geyA6ayB8CgkJCXNlbGYucGFydGl0aW9uKGssIDEpLmludGVyc2VjdGlvbihhTGlzdC5wYXJ0aXRpb24oaywgMSkpCgkJfTsKCQlsZXQgbiA9IHNlbGYuc2l6ZS5taW4oYUxpc3Quc2l6ZSk7CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCW4udG9CeURvKDEsIC0xKSB7IDprIHwKCQkJCWxldCBjb21tb24gPSBmaW5kKGspOwoJCQkJY29tbW9uLmlzRW1wdHkuaWZGYWxzZSB7CgkJCQkJY29tbW9uLnJldHVybgoJCQkJfQoJCQl9OwoJCQlbXQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _find_1 = sl.annotateFunction(function (_k) {
      /* Statements */
      return _intersection_2(
        _partition_3(_self, _k, 1n),
        _partition_3(_aList, _k, 1n),
      );
    }, ["k"]);
    sl.splArityCheck(_find_1, 1, "Initializer: _find_1");
    let _n = _min_2(_size_1(_self), _size_1(_aList));
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _toByDo_4(
        _n,
        1n,
        -1n,
        sl.annotateFunction(function (_k) {
          /* Statements */
          let _common = _find_1(_k);
          return _ifFalse_2(
            _isEmpty_1(_common),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_common);
            }, []),
          );
        }, ["k"]),
      );
      return [];
    }, ["return/1"]));
  }, ["self", "aList"]),
], [
  ["longestCommonSuffix"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IG4gPSB1LnNpemU7CgkJdS5jb3B5RnJvbVRvKG4gLSBsb25nZXN0Q29tbW9uU3VmZml4U2l6ZSh1LCB2KSArIDEsIG4pCgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _n = _size_1(_u);
    return _copyFromTo_3(
      _u,
      _plusSign_2(_hyphenMinus_2(_n, _longestCommonSuffixSize_2(_u, _v)), 1n),
      _n,
    );
  }, ["u", "v"]),
], [
  ["longestCommonSuffixSize"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IGEgPSB1LnNpemU7CgkJbGV0IGIgPSB2LnNpemU7CgkJbGV0IG4gPSBtaW4oYSwgYik7CgkJbGV0IGsgPSAwOwoJCXsgayA8IG4gJiB7IHVbYSAtIGtdID0gdltiIC0ga10gfSB9LndoaWxlVHJ1ZSB7CgkJCWsgOj0gayArIDEKCQl9OwoJCWsKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _a = _size_1(_u);
    let _b = _size_1(_v);
    let _n = _min_2(_a, _b);
    let _k = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(
              _at_2(_u, _hyphenMinus_2(_a, _k)),
              _at_2(_v, _hyphenMinus_2(_b, _k)),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _k;
  }, ["u", "v"]),
], [
  ["longestIncreasingSubsequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmOwoJCWxldCBuID0geC5zaXplOwoJCShuIDwgMikuaWYgewoJCQl4CgkJfSB7CgkJCWxldCBwID0gTGlzdChuLCAwKTsKCQkJbGV0IG0gPSBMaXN0KG4gKyAxLCAwKTsKCQkJbGV0IGwgPSAwOwoJCQlsZXQgYW5zd2VyID0gW107CgkJCTAudG9EbyhuIC0gMSkgeyA6aSB8CgkJCQlsZXQgbG8gPSAxOwoJCQkJbGV0IGhpID0gbDsKCQkJCXsKCQkJCQlsbyA8PSBoaQoJCQkJfS53aGlsZVRydWUgewoJCQkJCWxldCBtaWQgPSAoKGxvICsgaGkpIC8gMikuY2VpbGluZzsKCQkJCQkoeFttW21pZCArIDFdICsgMV0gPCB4W2kgKyAxXSkuaWYgewoJCQkJCQlsbyA6PSBtaWQgKyAxCgkJCQkJfSB7CgkJCQkJCWhpIDo9IG1pZCAtIDEKCQkJCQl9CgkJCQl9OwoJCQkJbGV0IHogPSBsbzsKCQkJCXBbaSArIDFdIDo9IG1bel07CgkJCQltW3ogKyAxXSA6PSBpOwoJCQkJKHogPiBsKS5pZlRydWUgewoJCQkJCWwgOj0gegoJCQkJfQoJCQl9OwoJCQlsZXQgayA9IG1bbCArIDFdOwoJCQlsLnRpbWVzUmVwZWF0IHsKCQkJCWFuc3dlci5hZGRGaXJzdCEoeFtrICsgMV0pOwoJCQkJayA6PSBwW2sgKyAxXQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _self;
    let _n = _size_1(_x);
    return _if_3(
      _lessThanSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _x;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = _List_2(_n, 0n);
        let _m = _List_2(_plusSign_2(_n, 1n), 0n);
        let _l = 0n;
        let _answer = [];
        _toDo_3(
          0n,
          _hyphenMinus_2(_n, 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _lo = 1n;
            let _hi = _l;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_lo, _hi);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _mid = _ceiling_1(_solidus_2(_plusSign_2(_lo, _hi), 2n));
                return _if_3(
                  _lessThanSign_2(
                    _at_2(
                      _x,
                      _plusSign_2(_at_2(_m, _plusSign_2(_mid, 1n)), 1n),
                    ),
                    _at_2(_x, _plusSign_2(_i, 1n)),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lo = _plusSign_2(_mid, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hi = _hyphenMinus_2(_mid, 1n);
                  }, []),
                );
              }, []),
            );
            let _z = _lo;
            _putInPlace_3(_p, _plusSign_2(_i, 1n), _at_2(_m, _z));
            _putInPlace_3(_m, _plusSign_2(_z, 1n), _i);
            return _ifTrue_2(
              _greaterThanSign_2(_z, _l),
              sl.annotateFunction(function () {
                /* Statements */
                return _l = _z;
              }, []),
            );
          }, ["i"]),
        );
        let _k = _at_2(_m, _plusSign_2(_l, 1n));
        _timesRepeat_2(
          _l,
          sl.annotateFunction(function () {
            /* Statements */
            _addFirstInPlace_2(_answer, _at_2(_x, _plusSign_2(_k, 1n)));
            return _k = _at_2(_p, _plusSign_2(_k, 1n));
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["noncontiguousSubsequences"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCVsxIC4uIHNlbGYuc2l6ZV0ucG93ZXJTZXREbyB7IDplYWNoIHwKCQkJKAoJCQkJZWFjaC5zaXplID4gMSAmIHsKCQkJCQllYWNoLmFkamFjZW50UGFpcnNBbGxTYXRpc2Z5IHsgOmkgOmogfAoJCQkJCQkoaiAtIGkpID0gMQoJCQkJCX0ubm90CgkJCQl9CgkJCSkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKHNlbGYuYXRBbGwoZWFjaCkpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _powerSetDo_2(
      _listRange_2(1n, _size_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _ampersand_2(
            _greaterThanSign_2(_size_1(_each), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _not_1(
                _adjacentPairsAllSatisfy_2(
                  _each,
                  sl.annotateFunction(function (_i, _j) {
                    /* Statements */
                    return _equalsSign_2(_hyphenMinus_2(_j, _i), 1n);
                  }, ["i", "j"]),
                ),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _atAll_2(_self, _each));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["orderedSubstrings"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCVtdCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJbGV0IHJ1biA9IFtzZWxmLmZpcnN0XTsKCQkJMi50b0RvKHNlbGYuc2l6ZSkgeyA6aSB8CgkJCQlsZXQgaXRlbSA9IHNlbGZbaV07CgkJCQlhRnVuY3Rpb24oc2VsZltpIC0gMV0sIGl0ZW0pLmlmIHsKCQkJCQlydW4uYWRkIShpdGVtKQoJCQkJfSB7CgkJCQkJYW5zd2VyLmFkZCEocnVuLmNvcHkpOwoJCQkJCXJ1bi5yZW1vdmVBbGwhOwoJCQkJCXJ1bi5hZGQhKGl0ZW0pCgkJCQl9CgkJCX07CgkJCWFuc3dlci5hZGQhKHJ1bik7CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        let _run = [_first_1(_self)];
        _toDo_3(
          2n,
          _size_1(_self),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _item = _at_2(_self, _i);
            return _if_3(
              _aFunction_2(_at_2(_self, _hyphenMinus_2(_i, 1n)), _item),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_run, _item);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, _copy_1(_run));
                _removeAllInPlace_1(_run);
                return _addInPlace_2(_run, _item);
              }, []),
            );
          }, ["i"]),
        );
        _addInPlace_2(_answer, _run);
        return _answer;
      }, []),
    );
  }, ["self", "aFunction/2"]),
], [
  ["orderedSubstrings"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmRlcmVkU3Vic3RyaW5ncyhwcmVjZWRlcy8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _orderedSubstrings_2(_self, _precedes_2);
  }, ["self"]),
], [
  ["sequenceCount"],
  ["self", "subsequence"],
  "eyA6c2VsZiA6c3Vic2VxdWVuY2UgfAoJCXNlbGYuc2VxdWVuY2VQb3NpdGlvbihzdWJzZXF1ZW5jZSkuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self, _subsequence) {
    /* Statements */
    return _size_1(_sequencePosition_2(_self, _subsequence));
  }, ["self", "subsequence"]),
], [
  ["sequencePosition"],
  ["self", "subsequence"],
  "eyA6c2VsZiA6c3Vic2VxdWVuY2UgfAoJCWxldCBrID0gc3Vic2VxdWVuY2Uuc2l6ZSAtIDE7CgkJc2VsZi5pbmRpY2VzT2ZTdWJzdHJpbmcoc3Vic2VxdWVuY2UpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCVtlYWNoLCBlYWNoICsga10KCQl9Cgl9",
  sl.annotateFunction(function (_self, _subsequence) {
    /* Statements */
    let _k = _hyphenMinus_2(_size_1(_subsequence), 1n);
    return _collect_2(
      _indicesOfSubstring_2(_self, _subsequence),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return [_each, _plusSign_2(_each, _k)];
      }, ["each"]),
    );
  }, ["self", "subsequence"]),
], [
  ["subsequences"],
  ["self", "aPredicate/1"],
  "eyA6c2VsZiA6YVByZWRpY2F0ZS8xIHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5zdWJzZXF1ZW5jZXNEbyB7IDplYWNoIHwKCQkJYVByZWRpY2F0ZShlYWNoKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaC5jb3B5KQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aPredicate_1) {
    sl.splArityCheck(
      _aPredicate_1,
      1,
      "Function definition: _self, _aPredicate_1",
    ); /* Statements */
    let _answer = [];
    _subsequencesDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aPredicate_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aPredicate/1"]),
], [
  ["subsequences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdWJzZXF1ZW5jZXModHJ1ZS5jb25zdGFudCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _subsequences_2(_self, _constant_1(true));
  }, ["self"]),
], [
  ["subsequencesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCVtdCgkJfSB7CgkJCWxldCBrID0gc2VsZi5zaXplOwoJCQlbMSAuLiBrXS5wb3dlclNldERvIHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKHNlbGYuYXRBbGwoZWFjaCkpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _size_1(_self);
        return _powerSetDo_2(
          _listRange_2(1n, _k),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _aFunction_1(_atAll_2(_self, _each));
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["substrings"],
  ["self", "aPredicate/1"],
  "eyA6c2VsZiA6YVByZWRpY2F0ZS8xIHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5zdWJzdHJpbmdzRG8geyA6ZWFjaCB8CgkJCWFQcmVkaWNhdGUoZWFjaCkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aPredicate_1) {
    sl.splArityCheck(
      _aPredicate_1,
      1,
      "Function definition: _self, _aPredicate_1",
    ); /* Statements */
    let _answer = [];
    _substringsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aPredicate_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aPredicate/1"]),
], [
  ["substrings"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdWJzdHJpbmdzKHRydWUuY29uc3RhbnQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _substrings_2(_self, _constant_1(true));
  }, ["self"]),
], [
  ["substringsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTAudG9EbyhzZWxmLnNpemUpIHsgOmVhY2ggfAoJCQlzZWxmLnBhcnRpdGlvbkRvKGVhY2gsIDEsIGFGdW5jdGlvbi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _toDo_3(
      0n,
      _size_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _partitionDo_4(_self, _each, 1n, _aFunction_1);
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["substringsInCommon"],
  ["self", "aList", "k"],
  "eyA6c2VsZiA6YUxpc3QgOmsgfAoJCXNlbGYucGFydGl0aW9uKGssIDEpLmludGVyc2VjdGlvbihhTGlzdC5wYXJ0aXRpb24oaywgMSkpCgl9",
  sl.annotateFunction(function (_self, _aList, _k) {
    /* Statements */
    return _intersection_2(
      _partition_3(_self, _k, 1n),
      _partition_3(_aList, _k, 1n),
    );
  }, ["self", "aList", "k"]),
]]);
_declareMethodList_3(["String"], "SequenceAlignment", [[
  ["contiguousSubsequences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbkNoYXJhY3RlcnNMaXN0KAoJCQljb250aWd1b3VzU3Vic2VxdWVuY2VzLzEKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _onCharactersList_2(_self, _contiguousSubsequences_1);
  }, ["self"]),
], [
  ["includesSubsequence"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLmluY2x1ZGVzU3Vic2VxdWVuY2UoCgkJCWFTdHJpbmcuY2hhcmFjdGVycwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _includesSubsequence_2(
      _characters_1(_self),
      _characters_1(_aString),
    );
  }, ["self", "aString"]),
], [
  ["includesSubstring"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5jbHVkZXMoX2FTdHJpbmcpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.includes(_aString);
  }, ["self", "aString"]),
], [
  ["indexOfSubstring"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5kZXhPZihfYVN0cmluZykgKyAxOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.indexOf(_aString) + 1;
  }, ["self", "aString"]),
], [
  ["indexOfSubstringStartingAt"],
  ["self", "aString", "anInteger"],
  "eyA6c2VsZiA6YVN0cmluZyA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHplcm9JbmRleCA9IHNsLnRvRmxvYXQoX2FuSW50ZWdlcikgLSAxOwoJCXJldHVybiBfc2VsZi5pbmRleE9mKF9hU3RyaW5nLCB6ZXJvSW5kZXgpICsgMTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aString, _anInteger) {
    /* Primitive */
    const zeroIndex = sl.toFloat(_anInteger) - 1;
    return _self.indexOf(_aString, zeroIndex) + 1;
  }, ["self", "aString", "anInteger"]),
], [
  ["lastIndexOfSubstring"],
  ["self", "subString"],
  "eyA6c2VsZiA6c3ViU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5sYXN0SW5kZXhPZihfc3ViU3RyaW5nKSArIDE7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _subString) {
    /* Primitive */
    return _self.lastIndexOf(_subString) + 1;
  }, ["self", "subString"]),
], [
  ["longestCommonSubsequence"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5vbkNoYXJhY3RlcnMgeyA6YyB8CgkJCWMubG9uZ2VzdENvbW1vblN1YnNlcXVlbmNlKAoJCQkJYVN0cmluZy5jaGFyYWN0ZXJzCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _onCharacters_2(
      _self,
      sl.annotateFunction(function (_c) {
        /* Statements */
        return _longestCommonSubsequence_2(_c, _characters_1(_aString));
      }, ["c"]),
    );
  }, ["self", "aString"]),
], [
  ["longestCommonSubstring"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5vbkNoYXJhY3RlcnMgeyA6YyB8CgkJCWMubG9uZ2VzdENvbW1vblN1YnN0cmluZygKCQkJCWFTdHJpbmcuY2hhcmFjdGVycwoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _onCharacters_2(
      _self,
      sl.annotateFunction(function (_c) {
        /* Statements */
        return _longestCommonSubstring_2(_c, _characters_1(_aString));
      }, ["c"]),
    );
  }, ["self", "aString"]),
], [
  ["longestCommonSubstringList"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLmxvbmdlc3RDb21tb25TdWJzdHJpbmdMaXN0KGFTdHJpbmcuY2hhcmFjdGVycykKCQkuY29sbGVjdChzdHJpbmdDYXRlbmF0ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _collect_2(
      _longestCommonSubstringList_2(
        _characters_1(_self),
        _characters_1(_aString),
      ),
      _stringCatenate_1,
    );
  }, ["self", "aString"]),
], [
  ["longestIncreasingSubsequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbkNvZGVQb2ludHMoCgkJCWxvbmdlc3RJbmNyZWFzaW5nU3Vic2VxdWVuY2UvMQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _onCodePoints_2(_self, _longestIncreasingSubsequence_1);
  }, ["self"]),
], [
  ["noncontiguousSubsequences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbkNoYXJhY3RlcnNMaXN0KAoJCQlub25jb250aWd1b3VzU3Vic2VxdWVuY2VzLzEKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _onCharactersList_2(_self, _noncontiguousSubsequences_1);
  }, ["self"]),
], [
  ["subsequences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbkNoYXJhY3RlcnNMaXN0KAoJCQlzdWJzZXF1ZW5jZXMvMQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _onCharactersList_2(_self, _subsequences_1);
  }, ["self"]),
], [
  ["substrings"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbkNoYXJhY3RlcnNMaXN0KAoJCQlzdWJzdHJpbmdzLzEKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _onCharactersList_2(_self, _substrings_1);
  }, ["self"]),
]]);
