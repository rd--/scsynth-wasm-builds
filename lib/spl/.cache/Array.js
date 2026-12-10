/*  Requires: Function List Range  */

_declareMethodList_3(["List"], "Array", [[
  ["FloatArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0FycmF5LmlmIHsKCQkJRmxvYXQoc2VsZikKCQl9IHsKCQkJc2VsZi5lcnJvcignRmxvYXRBcnJheScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isArray_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "FloatArray");
      }, []),
    );
  }, ["self"]),
], [
  ["FloatIrregularArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float_1(_self);
  }, ["self"]),
], [
  ["FloatMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCUZsb2F0KHNlbGYpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0Zsb2F0TWF0cml4JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "FloatMatrix");
      }, []),
    );
  }, ["self"]),
], [
  ["FloatVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCUZsb2F0KHNlbGYpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0Zsb2F0VmVjdG9yJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "FloatVector");
      }, []),
    );
  }, ["self"]),
], [
  ["IntegerVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCUludGVnZXIoc2VsZikKCQl9IHsKCQkJc2VsZi5lcnJvcignSW50ZWdlclZlY3RvcicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "IntegerVector");
      }, []),
    );
  }, ["self"]),
], [
  ["arrayDepth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaW1lbnNpb25zLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_dimensions_1(_self));
  }, ["self"]),
], [
  ["arrayFlatten"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0FycmF5LmlmIHsKCQkJbGV0IFtyLCBjLCBpLCBqXSA9IHNlbGYuc2hhcGUudGFrZSg0TCk7CgkJCWxldCBuID0gciAqIGk7CgkJCWxldCBtID0gYyAqIGo7CgkJCWxldCBwID0gMUw7CgkJCWxldCBhbnN3ZXIgPSBMaXN0KG4sIG5pbCk7CgkJCTFMLnRvRG8ocikgeyA6dyB8CgkJCQkxTC50b0RvKGkpIHsgOnggfAoJCQkJCWxldCByb3cgPSBMaXN0KG0sIG5pbCk7CgkJCQkJbGV0IHEgPSAxTDsKCQkJCQlhbnN3ZXJbcF0gOj0gcm93OwoJCQkJCXAgOj0gcCArIDFMOwoJCQkJCTFMLnRvRG8oYykgeyA6eSB8CgkJCQkJCTFMLnRvRG8oaikgeyA6eiB8CgkJCQkJCQlyb3dbcV0gOj0gc2VsZlt3XVt5XVt4XVt6XTsKCQkJCQkJCXEgOj0gcSArIDFMCgkJCQkJCX0KCQkJCQl9CgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0gewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5hcnJheUZsYXR0ZW46IG5vdCBhcnJheScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isArray_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_take_2(_shape_1(_self), 4n), 4n);
        let _r = _at_2(__SplVar1, 1n);
        let _c = _at_2(__SplVar1, 2n);
        let _i = _at_2(__SplVar1, 3n);
        let _j = _at_2(__SplVar1, 4n);
        let _n = _asterisk_2(_r, _i);
        let _m = _asterisk_2(_c, _j);
        let _p = 1n;
        let _answer = _List_2(_n, null);
        _toDo_3(
          1n,
          _r,
          sl.annotateFunction(function (_w) {
            /* Statements */
            return _toDo_3(
              1n,
              _i,
              sl.annotateFunction(function (_x) {
                /* Statements */
                let _row = _List_2(_m, null);
                let _q = 1n;
                _putInPlace_3(_answer, _p, _row);
                _p = _plusSign_2(_p, 1n);
                return _toDo_3(
                  1n,
                  _c,
                  sl.annotateFunction(function (_y) {
                    /* Statements */
                    return _toDo_3(
                      1n,
                      _j,
                      sl.annotateFunction(function (_z) {
                        /* Statements */
                        _putInPlace_3(
                          _row,
                          _q,
                          _at_2(_at_2(_at_2(_at_2(_self, _w), _y), _x), _z),
                        );
                        return _q = _plusSign_2(_q, 1n);
                      }, ["z"]),
                    );
                  }, ["y"]),
                );
              }, ["x"]),
            );
          }, ["w"]),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>arrayFlatten: not array");
      }, []),
    );
  }, ["self"]),
], [
  ["assertIsOfShape"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNlbGYuYXNzZXJ0IHsKCQkJc2VsZi5zaGFwZSA9IHNoYXBlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _assert_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_shape_1(_self), _shape);
      }, []),
    );
  }, ["self", "shape"]),
], [
  ["centerArray"],
  ["self", "operand", "x"],
  "eyA6c2VsZiA6b3BlcmFuZCA6eCB8CgkJb3BlcmFuZC5zaXplLmNhc2VPZigKCQkJWwoJCQkJMUwgLT4gewoJCQkJCXNlbGYuY2VudGVyTGlzdChvcGVyYW5kWzFMXSwgeCkKCQkJCX0sCgkJCQkyTCAtPiB7CgkJCQkJc2VsZi5jZW50ZXJNYXRyaXgob3BlcmFuZCwgeCkKCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _x) {
    /* Statements */
    return _caseOf_2(_size_1(_operand), [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _centerList_3(_self, _at_2(_operand, 1n), _x);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _centerMatrix_3(_self, _operand, _x);
        }, []),
      ),
    ]);
  }, ["self", "operand", "x"]),
], [
  ["coordinateBoundingBoxArray"],
  ["bounds", "steps", "offset"],
  "eyA6Ym91bmRzIDpzdGVwcyA6b2Zmc2V0IHwKCQlsZXQgW20sIG5dID0gYm91bmRzLnNoYXBlOwoJCWJvdW5kcy50cmFuc3Bvc2UuY29vcmRpbmF0ZUJvdW5kc0FycmF5KHN0ZXBzLCBvZmZzZXQpCgl9",
  sl.annotateFunction(function (_bounds, _steps, _offset) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_bounds), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return _coordinateBoundsArray_3(_transpose_1(_bounds), _steps, _offset);
  }, ["bounds", "steps", "offset"]),
], [
  ["coordinateBoundingBoxArray"],
  ["bounds", "steps"],
  "eyA6Ym91bmRzIDpzdGVwcyB8CgkJYm91bmRzLmNvb3JkaW5hdGVCb3VuZGluZ0JveEFycmF5KHN0ZXBzLCBbMExdKQoJfQ==",
  sl.annotateFunction(function (_bounds, _steps) {
    /* Statements */
    return _coordinateBoundingBoxArray_3(_bounds, _steps, [0n]);
  }, ["bounds", "steps"]),
], [
  ["coordinateBoundsArray"],
  ["rangeList", "stepList", "offset"],
  "eyA6cmFuZ2VMaXN0IDpzdGVwTGlzdCA6b2Zmc2V0IHwKCQkocmFuZ2VMaXN0ICsuZWFjaCBvZmZzZXQpLndpdGhDb2xsZWN0KHN0ZXBMaXN0KSB7IDpyYW5nZSA6c3RlcCB8CgkJCWxldCBbbCwgcl0gPSByYW5nZTsKCQkJW2wsIGwgKyBzdGVwIC4uIHJdCgkJfS50dXBsZXNBcnJheQoJfQ==",
  sl.annotateFunction(function (_rangeList, _stepList, _offset) {
    /* Statements */
    return _tuplesArray_1(
      _withCollect_3(
        _binaryApply_3(_each_1(_plusSign_2), _rangeList, _offset),
        _stepList,
        sl.annotateFunction(function (_range, _step) {
          /* Statements */
          let __SplVar3 = _assertIsOfSize_2(_range, 2n);
          let _l = _at_2(__SplVar3, 1n);
          let _r = _at_2(__SplVar3, 2n);
          return _listThenTo_3(_l, _plusSign_2(_l, _step), _r);
        }, ["range", "step"]),
      ),
    );
  }, ["rangeList", "stepList", "offset"]),
], [
  ["coordinateBoundsArray"],
  ["rangeList", "stepList"],
  "eyA6cmFuZ2VMaXN0IDpzdGVwTGlzdCB8CgkJY29vcmRpbmF0ZUJvdW5kc0FycmF5KHJhbmdlTGlzdCwgc3RlcExpc3QsIFswTF0pCgl9",
  sl.annotateFunction(function (_rangeList, _stepList) {
    /* Statements */
    return _coordinateBoundsArray_3(_rangeList, _stepList, [0n]);
  }, ["rangeList", "stepList"]),
], [
  ["coordinateBoundsList"],
  ["rangeList", "stepList", "offset"],
  "eyA6cmFuZ2VMaXN0IDpzdGVwTGlzdCA6b2Zmc2V0IHwKCQkocmFuZ2VMaXN0ICsuZWFjaCBvZmZzZXQpLndpdGhDb2xsZWN0KHN0ZXBMaXN0KSB7IDpyYW5nZSA6c3RlcCB8CgkJCWxldCBbbCwgcl0gPSByYW5nZTsKCQkJW2wsIGwgKyBzdGVwIC4uIHJdCgkJfS50dXBsZXMKCX0=",
  sl.annotateFunction(function (_rangeList, _stepList, _offset) {
    /* Statements */
    return _tuples_1(
      _withCollect_3(
        _binaryApply_3(_each_1(_plusSign_2), _rangeList, _offset),
        _stepList,
        sl.annotateFunction(function (_range, _step) {
          /* Statements */
          let __SplVar4 = _assertIsOfSize_2(_range, 2n);
          let _l = _at_2(__SplVar4, 1n);
          let _r = _at_2(__SplVar4, 2n);
          return _listThenTo_3(_l, _plusSign_2(_l, _step), _r);
        }, ["range", "step"]),
      ),
    );
  }, ["rangeList", "stepList", "offset"]),
], [
  ["dimensions"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoYW5JbnRlZ2VyIDwgMUwpLmlmIHsKCQkJW10KCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQlhbnN3ZXIuYWRkIShzZWxmLnNpemUpOwoJCQkoCgkJCQlzZWxmLmlzTm90RW1wdHkgJiB7CgkJCQkJc2VsZi5hbGxTYXRpc2Z5KGlzU2VxdWVuY2UvMSkKCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJbGV0IGsgPSBzZWxmLmFueU9uZS5zaXplOwoJCQkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJCWVhY2guc2l6ZSA9IGsKCQkJCX0uaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkQWxsISgKCQkJCQkJc2VsZi5hbnlPbmUuZGltZW5zaW9ucyhhbkludGVnZXIgLSAxTCkKCQkJCQkpCgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_anInteger, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _addInPlace_2(_answer, _size_1(_self));
        _ifTrue_2(
          _ampersand_2(
            _isNotEmpty_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return _allSatisfy_2(_self, _isSequence_1);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = _size_1(_anyOne_1(_self));
            return _ifTrue_2(
              _allSatisfy_2(
                _self,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _equalsSign_2(_size_1(_each), _k);
                }, ["each"]),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addAllInPlace_2(
                  _answer,
                  _dimensions_2(
                    _anyOne_1(_self),
                    _hyphenMinus_2(_anInteger, 1n),
                  ),
                );
              }, []),
            );
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["dimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaW1lbnNpb25zKEluZmluaXR5KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dimensions_2(_self, Infinity);
  }, ["self"]),
], [
  ["flipLeftRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYucmV2ZXJzZQoJCX0gewoJCQlzZWxmLmlzTWF0cml4LmlmIHsKCQkJCXNlbGYuY29sbGVjdChyZXZlcnNlLzEpCgkJCX0gewoJCQkJc2VsZi5jb2xsZWN0KGZsaXBMZWZ0UmlnaHQvMSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _reverse_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(_self, _reverse_1);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(_self, _flipLeftRight_1);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["impliedShape"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtzZWxmLnNpemVdOwoJCQkxTC50b0RvKHNlbGYuZGVwdGggLSAyTCkgeyA6aSB8CgkJCQlhbnN3ZXIuYWRkISgKCQkJCQlzZWxmLmxldmVsKFtpXSkuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJZWFjaC5uZXN0LnNpemUKCQkJCQl9Lm1heAoJCQkJKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [_size_1(_self)];
        _toDo_3(
          1n,
          _hyphenMinus_2(_depth_1(_self), 2n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _addInPlace_2(
              _answer,
              _max_1(
                _collect_2(
                  _level_2(_self, [_i]),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _size_1(_nest_1(_each));
                  }, ["each"]),
                ),
              ),
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["irregularIota"],
  ["a", "zero"],
  "eyA6YSA6emVybyB8CgkJaXJyZWd1bGFySW90YUFycmF5KAoJCQlJbnRlZ2VyKGEpLAoJCQlJbnRlZ2VyKHplcm8pCgkJKS5ub3JtYWxBcnJheQoJCS5kZWVwRGVsZXRlTWlzc2luZwoJfQ==",
  sl.annotateFunction(function (_a, _zero) {
    /* Statements */
    return _deepDeleteMissing_1(
      _normalArray_1(_irregularIotaArray_2(_Integer_1(_a), _Integer_1(_zero))),
    );
  }, ["a", "zero"]),
], [
  ["irregularIota"],
  ["a"],
  "eyA6YSB8CgkJYS5pcnJlZ3VsYXJJb3RhKDFMKQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return _irregularIota_2(_a, 1n);
  }, ["a"]),
], [
  ["irregularIotaArray"],
  ["a", "zero"],
  "eyA6YSA6emVybyB8CgkJYQoJCS5pcnJlZ3VsYXJTaGFwZUluZGljZXMKCQkud2l0aEluZGV4Q29sbGVjdCB7IDppIDpqIHwKCQkJaSAtPiAoaiAtIDFMICsgemVybykKCQl9LlNwYXJzZUFycmF5KAoJCQlhLmlycmVndWxhclNoYXBlQm91bmRpbmdTaGFwZSwKCQkJbmlsCgkJKQoJfQ==",
  sl.annotateFunction(function (_a, _zero) {
    /* Statements */
    return _SparseArray_3(
      _withIndexCollect_2(
        _irregularShapeIndices_1(_a),
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          return _hyphenMinusGreaterThanSign_2(
            _i,
            _plusSign_2(_hyphenMinus_2(_j, 1n), _zero),
          );
        }, ["i", "j"]),
      ),
      _irregularShapeBoundingShape_1(_a),
      null,
    );
  }, ["a", "zero"]),
], [
  ["irregularShape"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGIgPSBbYS5zaXplXSArKyAxTC50b0NvbGxlY3QoYS5kZXB0aCAtIDJMKSB7IDppIHwKCQkJYS5hdExldmVsQ29sbGVjdChbaV0sIHNpemUvMSkKCQl9OwoJCWIuYXRMZXZlbENvbGxlY3QoWzBMIC4uIGIuZGVwdGggLSAyTF0pIHsgOmMgfAoJCQljLmlzTGlzdC5pZiB7CgkJCQljLmZpbmRSZXBlYXQKCQkJfSB7CgkJCQljCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _b = _plusSignPlusSign_2(
      [_size_1(_a)],
      _toCollect_3(
        1n,
        _hyphenMinus_2(_depth_1(_a), 2n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _atLevelCollect_3(_a, [_i], _size_1);
        }, ["i"]),
      ),
    );
    return _atLevelCollect_3(
      _b,
      _listRange_2(0n, _hyphenMinus_2(_depth_1(_b), 2n)),
      sl.annotateFunction(function (_c) {
        /* Statements */
        return _if_3(
          _isList_1(_c),
          sl.annotateFunction(function () {
            /* Statements */
            return _findRepeat_1(_c);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _c;
          }, []),
        );
      }, ["c"]),
    );
  }, ["a"]),
], [
  ["irregularShapeBoundingShape"],
  ["a"],
  "eyA6YSB8CgkJbGV0IG4gPSBhWzFMXTsKCQlsZXQgbSA9IGEuYWxsQnV0Rmlyc3QuY29sbGVjdChkZWVwTWF4LzEpOwoJCVtuXSArKyBtCgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _n = _at_2(_a, 1n);
    let _m = _collect_2(_allButFirst_1(_a), _deepMax_1);
    return _plusSignPlusSign_2([_n], _m);
  }, ["a"]),
], [
  ["irregularShapeIndices"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGIgPSBhLmRyb3A7CgkJYS5pcnJlZ3VsYXJTaGFwZUJvdW5kaW5nU2hhcGUKCQkuc2hhcGVJbmRpY2VzLnNlbGVjdCB7IDppIHwKCQkJbGV0IGogPSBpLmRyb3BMYXN0OwoJCQlqLnByZWZpeGVzLndpdGhJbmRleENvbGxlY3QgeyA6ayA6eSB8CgkJCQlsZXQgeiA9IGIuYXQoeSkuYXRQYXRoV3JhcChrKTsKCQkJCWlbeSArIDFMXSA8PSB6CgkJCX0uYWxsVHJ1ZQoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _b = _drop_1(_a);
    return _select_2(
      _shapeIndices_1(_irregularShapeBoundingShape_1(_a)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _dropLast_1(_i);
        return _allTrue_1(
          _withIndexCollect_2(
            _prefixes_1(_j),
            sl.annotateFunction(function (_k, _y) {
              /* Statements */
              let _z = _atPathWrap_2(_at_2(_b, _y), _k);
              return _lessThanSignEqualsSign_2(
                _at_2(_i, _plusSign_2(_y, 1n)),
                _z,
              );
            }, ["k", "y"]),
          ),
        );
      }, ["i"]),
    );
  }, ["a"]),
], [
  ["isArray"],
  ["self", "depth", "aFunction/1"],
  "eyA6c2VsZiA6ZGVwdGggOmFGdW5jdGlvbi8xIHwKCQlsZXQgcmhvID0gc2VsZi5zaGFwZU9yTmlsOwoJCXJoby5pc05vdE5pbCAmIHsKCQkJcmhvLnNpemUgPSBkZXB0aCAmIHsKCQkJCXNlbGYuZGVlcEFsbFNhdGlzZnkoYUZ1bmN0aW9uLzEpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _depth, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _depth, _aFunction_1",
    ); /* Statements */
    let _rho = _shapeOrNil_1(_self);
    return _ampersand_2(
      _isNotNil_1(_rho),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_rho), _depth),
          sl.annotateFunction(function () {
            /* Statements */
            return _deepAllSatisfy_2(_self, _aFunction_1);
          }, []),
        );
      }, []),
    );
  }, ["self", "depth", "aFunction/1"]),
], [
  ["isArray"],
  ["self", "depth"],
  "eyA6c2VsZiA6ZGVwdGggfAoJCWxldCByaG8gPSBzZWxmLnNoYXBlT3JOaWw7CgkJcmhvLmlzTm90TmlsICYgewoJCQlyaG8uc2l6ZSA9IGRlcHRoCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _depth) {
    /* Statements */
    let _rho = _shapeOrNil_1(_self);
    return _ampersand_2(
      _isNotNil_1(_rho),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_size_1(_rho), _depth);
      }, []),
    );
  }, ["self", "depth"]),
], [
  ["isArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZU9yTmlsLmlzTm90TmlsCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotNil_1(_shapeOrNil_1(_self));
  }, ["self"]),
], [
  ["isCommensurate"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYuc2hhcGUgPSBvdGhlci5zaGFwZSAmIHsKCQkJc2VsZi5lbGVtZW50VHlwZSA9IG90aGVyLmVsZW1lbnRUeXBlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_shape_1(_self), _shape_1(_other)),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_elementType_1(_self), _elementType_1(_other));
      }, []),
    );
  }, ["self", "other"]),
], [
  ["isCostasArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Blcm11dGF0aW9uTGlzdCAmIHsKCQkJc2VsZgoJCQkudHJpYW5ndWxhckRpZmZlcmVuY2VUYWJsZQoJCQkuYWxsU2F0aXNmeShpc0R1cGxpY2F0ZUZyZWUvMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPermutationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _triangularDifferenceTable_1(_self),
          _isDuplicateFree_1,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isFloatMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcnJheURlcHRoID0gMkwgJiB7CgkJCXNlbGYuZGVlcEFsbFNhdGlzZnkoaXNGbG9hdC8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_arrayDepth_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _deepAllSatisfy_2(_self, _isFloat_1);
      }, []),
    );
  }, ["self"]),
], [
  ["isFloatVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzRmxvYXQvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isFloat_1);
  }, ["self"]),
], [
  ["isMatrix"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaXNBcnJheSgyTCwgYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _isArray_3(_self, 2n, _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["isMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcnJheURlcHRoID0gMkwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_arrayDepth_1(_self), 2n);
  }, ["self"]),
], [
  ["isVector"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYWxsVHJ1ZSB7IDplYWNoIHwKCQkJZWFjaC5pc0xpc3Qubm90ICYgewoJCQkJYUZ1bmN0aW9uKGVhY2gpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _allTrue_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ampersand_2(
          _not_1(_isList_1(_each)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_each);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["isVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxGYWxzZShpc0xpc3QvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allFalse_2(_self, _isList_1);
  }, ["self"]),
], [
  ["ones"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzFMXS5yZXNoYXBlKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reshape_2([1n], _self);
  }, ["self"]),
], [
  ["padLeft"],
  ["self", "aList", "anObject"],
  "eyA6c2VsZiA6YUxpc3QgOmFuT2JqZWN0IHwKCQlzZWxmLnBhZFJpZ2h0KGFMaXN0Lm5lZ2F0ZSwgYW5PYmplY3QpCgl9",
  sl.annotateFunction(function (_self, _aList, _anObject) {
    /* Statements */
    return _padRight_3(_self, _negate_1(_aList), _anObject);
  }, ["self", "aList", "anObject"]),
], [
  ["padLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWRMZWZ0KHNlbGYuaW1wbGllZFNoYXBlLCAwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padLeft_3(_self, _impliedShape_1(_self), 0n);
  }, ["self"]),
], [
  ["padRight"],
  ["self", "shape", "anObject"],
  "eyA6c2VsZiA6c2hhcGUgOmFuT2JqZWN0IHwKCQlzaGFwZS5pbmNsdWRlcygwTCkuaWYgewoJCQlbXQoJCX0gewoJCQlsZXQgbGVuZ3RoID0gc2hhcGVbMUxdLmFiczsKCQkJbGV0IGFmZml4U2l6ZSA9IChsZW5ndGggLSBzZWxmLnNpemUpLm1heCgwTCk7CgkJCWxldCBhZmZpeCA9IExpc3QoYWZmaXhTaXplLCBhbk9iamVjdCk7CgkJCWxldCBwcmVmaXggPSAobGVuZ3RoIDwgc2VsZi5zaXplKS5pZiB7IHNlbGYuZmlyc3QobGVuZ3RoKSB9IHsgc2VsZiB9OwoJCQlsZXQgcmVzdWx0ID0gc2hhcGVbMUxdLmlzTmVnYXRpdmUuaWYgeyBhZmZpeCArKyBwcmVmaXggfSB7IHByZWZpeCArKyBhZmZpeCB9OwoJCQkoc2hhcGUuc2l6ZSA9IDFMKS5pZiB7CgkJCQlyZXN1bHQKCQkJfSB7CgkJCQlsZXQgbmV4dFNoYXBlID0gc2hhcGUuYWxsQnV0Rmlyc3Q7CgkJCQlyZXN1bHQuY29sbGVjdCB7IDplYWNoIHwKCQkJCQlwYWRSaWdodChlYWNoLm5lc3QsIG5leHRTaGFwZSwgYW5PYmplY3QpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _shape, _anObject) {
    /* Statements */
    return _if_3(
      _includes_2(_shape, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _length = _abs_1(_at_2(_shape, 1n));
        let _affixSize = _max_2(_hyphenMinus_2(_length, _size_1(_self)), 0n);
        let _affix = _List_2(_affixSize, _anObject);
        let _prefix = _if_3(
          _lessThanSign_2(_length, _size_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _first_2(_self, _length);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
        let _result = _if_3(
          _isNegative_1(_at_2(_shape, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2(_affix, _prefix);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2(_prefix, _affix);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_size_1(_shape), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _result;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _nextShape = _allButFirst_1(_shape);
            return _collect_2(
              _result,
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _padRight_3(_nest_1(_each), _nextShape, _anObject);
              }, ["each"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "shape", "anObject"]),
], [
  ["padRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWRSaWdodChzZWxmLmltcGxpZWRTaGFwZSwgMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padRight_3(_self, _impliedShape_1(_self), 0n);
  }, ["self"]),
], [
  ["rank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_shape_1(_self));
  }, ["self"]),
], [
  ["rankUnchecked"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQlzZWxmLmlzRW1wdHkgfCB7CgkJCQlzZWxmWzFMXS5pc0xpc3Qubm90CgkJCX0KCQkpLmlmIHsKCQkJMUwKCQl9IHsKCQkJMUwgKyBzZWxmWzFMXS5yYW5rVW5jaGVja2VkCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isEmpty_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _not_1(_isList_1(_at_2(_self, 1n)));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(1n, _rankUnchecked_1(_at_2(_self, 1n)));
      }, []),
    );
  }, ["self"]),
], [
  ["ravel"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbGF0dGVuCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _flatten_1(_self);
  }, ["self"]),
], [
  ["recycle"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCWxldCByZXN1bHQgPSAxTC50byhzaGFwZVsxTF0pLmNvbGxlY3QgeyA6aSB8CgkJCXNlbGYuYXRXcmFwKGkpCgkJfTsKCQkoc2hhcGUuc2l6ZSA9IDFMKS5pZiB7CgkJCXJlc3VsdAoJCX0gewoJCQlsZXQgbmV4dFNoYXBlID0gc2hhcGUuYWxsQnV0Rmlyc3Q7CgkJCXJlc3VsdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJcmVjeWNsZShlYWNoLm5lc3QsIG5leHRTaGFwZSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    let _result = _collect_2(
      _to_2(1n, _at_2(_shape, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _atWrap_2(_self, _i);
      }, ["i"]),
    );
    return _if_3(
      _equalsSign_2(_size_1(_shape), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _result;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nextShape = _allButFirst_1(_shape);
        return _collect_2(
          _result,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _recycle_2(_nest_1(_each), _nextShape);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "shape"]),
], [
  ["recycle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWN5Y2xlKHNlbGYuaW1wbGllZFNoYXBlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _recycle_2(_self, _impliedShape_1(_self));
  }, ["self"]),
], [
  ["replaceSubarray"],
  ["self", "indices", "subarray"],
  "eyA6c2VsZiA6aW5kaWNlcyA6c3ViYXJyYXkgfAoJCWxldCBzaGFwZSA9IHN1YmFycmF5LnNoYXBlOwoJCShzaGFwZSA9IGluZGljZXMuY29sbGVjdChzaXplLzEpKS5pZiB7CgkJCWxldCBpID0gaW5kaWNlcy50dXBsZXM7CgkJCWxldCBqID0gc2hhcGUuY29sbGVjdCB7IDpuIHwKCQkJCVsxTCAuLiBuXQoJCQl9LnR1cGxlczsKCQkJaS53aXRoRG8oaikgeyA6cCA6cSB8CgkJCQlzZWxmLmF0UGF0aFB1dCEocCwgc3ViYXJyYXkuYXRQYXRoKHEpKQoJCQl9CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+PnJlcGxhY2VTdWJhcnJheTogaW5kZXggbWlzbWF0Y2gnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _indices, _subarray) {
    /* Statements */
    let _shape = _shape_1(_subarray);
    return _if_3(
      _equalsSign_2(_shape, _collect_2(_indices, _size_1)),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _tuples_1(_indices);
        let _j = _tuples_1(
          _collect_2(
            _shape,
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _listRange_2(1n, _n);
            }, ["n"]),
          ),
        );
        return _withDo_3(
          _i,
          _j,
          sl.annotateFunction(function (_p, _q) {
            /* Statements */
            return _atPathPutInPlace_3(_self, _p, _atPath_2(_subarray, _q));
          }, ["p", "q"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>replaceSubarray: index mismatch");
      }, []),
    );
  }, ["self", "indices", "subarray"]),
], [
  ["reshapeList"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNlbGYuYXNzZXJ0SXNPZlNpemUoc2hhcGUucHJvZHVjdCk7CgkJc2hhcGUuYWxsQnV0Rmlyc3QucmV2ZXJzZURvIHsgOm4gfAoJCQlzZWxmIDo9IHNlbGYuY2x1bXAobikKCQl9OwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    _assertIsOfSize_2(_self, _product_1(_shape));
    _reverseDo_2(
      _allButFirst_1(_shape),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _self = _clump_2(_self, _n);
      }, ["n"]),
    );
    return _self;
  }, ["self", "shape"]),
], [
  ["shape"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuc2hhcGVPck5pbDsKCQlhbnN3ZXIuaWZOaWwgewoJCQlzZWxmLmVycm9yKCdzaGFwZTogaXJyZWd1bGFyIGFycmF5cyBkbyBub3QgaGF2ZSBzaGFwZScpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _shapeOrNil_1(_self);
    _ifNil_2(
      _answer,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "shape: irregular arrays do not have shape");
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["shapeOrNil"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDBMKS5pZiB7CgkJCVswTF0KCQl9IHsKCQkJbGV0IHR5cGUgPSBzZWxmLnR5cGVOYW1lOwoJCQlsZXQgZWxlbWVudFR5cGVzID0gc2VsZi5lbGVtZW50VHlwZXM7CgkJCWVsZW1lbnRUeXBlcy5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJZWFjaCA9IHR5cGUKCQkJfS5pZiB7CgkJCQlsZXQgZWxlbWVudFNoYXBlcyA9IHNlbGYuY29sbGVjdChzaGFwZS8xKTsKCQkJCShlbGVtZW50U2hhcGVzLm51Yig9KS5zaXplID0gMUwpLmlmIHsKCQkJCQlbc2VsZi5zaXplXSArKyBlbGVtZW50U2hhcGVzLmZpcnN0CgkJCQl9IHsKCQkJCQluaWwKCQkJCX0KCQkJfSB7CgkJCQllbGVtZW50VHlwZXMuaW5jbHVkZXModHlwZSkuaWYgewoJCQkJCW5pbAoJCQkJfSB7CgkJCQkJW3NlbGYuc2l6ZV0KCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _type = _typeName_1(_self);
        let _elementTypes = _elementTypes_1(_self);
        return _if_3(
          _allSatisfy_2(
            _elementTypes,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _equalsSign_2(_each, _type);
            }, ["each"]),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let _elementShapes = _collect_2(_self, _shape_1);
            return _if_3(
              _equalsSign_2(_size_1(_nub_2(_elementShapes, _equalsSign_2)), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [_size_1(_self)],
                  _first_1(_elementShapes),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return null;
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _includes_2(_elementTypes, _type),
              sl.annotateFunction(function () {
                /* Statements */
                return null;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return [_size_1(_self)];
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["shapeUnchecked"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJWzBMXQoJCX0gewoJCQlsZXQgbGVmdG1vc3QgPSBzZWxmWzFMXTsKCQkJbGVmdG1vc3QuaXNMaXN0LmlmIHsKCQkJCVtzZWxmLnNpemVdICsrIGxlZnRtb3N0LnNoYXBlVW5jaGVja2VkCgkJCX0gewoJCQkJW3NlbGYuc2l6ZV0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _leftmost = _at_2(_self, 1n);
        return _if_3(
          _isList_1(_leftmost),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2(
              [_size_1(_self)],
              _shapeUnchecked_1(_leftmost),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_size_1(_self)];
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["shiftDimensions"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnJlc2hhcGUoCgkJCXNlbGYuc2hhcGUucm90YXRlTGVmdChhbkludGVnZXIpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _reshape_2(_self, _rotateLeft_2(_shape_1(_self), _anInteger));
  }, ["self", "anInteger"]),
], [
  ["subarray"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJbGV0IGsgPSBpbmRpY2VzLnNpemU7CgkJbGV0IGkgPSBpbmRpY2VzWzFMXTsKCQlsZXQgYSA9IHNlbGYuYXRBbGwoaSk7CgkJKGsgPSAxTCkuaWYgewoJCQlhCgkJfSB7CgkJCWxldCBqID0gaW5kaWNlcy5hbGxCdXRGaXJzdDsKCQkJYS5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5zdWJhcnJheShqKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _indices) {
    /* Statements */
    let _k = _size_1(_indices);
    let _i = _at_2(_indices, 1n);
    let _a = _atAll_2(_self, _i);
    return _if_3(
      _equalsSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _allButFirst_1(_indices);
        return _collect_2(
          _a,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _subarray_2(_each, _j);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "indices"]),
], [
  ["tensorProduct"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJMUwKCQl9IHsKCQkJc2VsZi5mb2xkUmlnaHQob3V0ZXJQcm9kdWN0LzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _foldRight_2(_self, _outerProduct_2);
      }, []),
    );
  }, ["self"]),
], [
  ["transposeTriangle"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGsgPSBhLnNpemU7CgkJMUwudG9Db2xsZWN0KGspIHsgOmMgfAoJCQkxTC50b0NvbGxlY3QoayAtIGMgKyAxTCkgeyA6ciB8CgkJCQlhW3JdW2NdCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _size_1(_a);
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_c) {
        /* Statements */
        return _toCollect_3(
          1n,
          _plusSign_2(_hyphenMinus_2(_k, _c), 1n),
          sl.annotateFunction(function (_r) {
            /* Statements */
            return _at_2(_at_2(_a, _r), _c);
          }, ["r"]),
        );
      }, ["c"]),
    );
  }, ["a"]),
], [
  ["zeroes"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzBMXS5yZXNoYXBlKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reshape_2([0n], _self);
  }, ["self"]),
]]);
_declareMethodList_3(["List", "Range"], "Array", [[
  ["arrayPad"],
  ["self", "z", "o"],
  "eyA6c2VsZiA6eiA6byB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbbSwgbl0gPSB6OwoJCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQkJMUwudG8oayArIHouc3VtKS5jb2xsZWN0IHsgOmkgfAoJCQkJbGV0IGQgPSBpIC0gbTsKCQkJCWQuaXNCZXR3ZWVuKDFMLCBrKS5pZiB7CgkJCQkJc2VsZltkXQoJCQkJfSB7CgkJCQkJbwoJCQkJfQoJCQl9CgkJfSB7CgkJCXNlbGYuaXNNYXRyaXguaWYgewoJCQkJbGV0IFttLCBuXSA9IHo7CgkJCQlsZXQgW2EsIGJdID0gc2VsZi5zaGFwZTsKCQkJCWxldCBwID0gbS5zdW0gKyBhOwoJCQkJbGV0IHEgPSBuLnN1bSArIGI7CgkJCQl7IDppIDpqIHwKCQkJCQlsZXQgZCA9IGkgLSBtWzFMXTsKCQkJCQlsZXQgZSA9IGogLSBuWzFMXTsKCQkJCQkoCgkJCQkJCWQuaXNCZXR3ZWVuKDFMLCBhKSAmIHsKCQkJCQkJCWUuaXNCZXR3ZWVuKDFMLCBiKQoJCQkJCQl9CgkJCQkJKS5pZiB7CgkJCQkJCXNlbGZbZF1bZV0KCQkJCQl9IHsKCQkJCQkJbwoJCQkJCX0KCQkJCX0udGFibGUoMUwudG8ocCksIDFMLnRvKHEpKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ2FycmF5UGFkJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _z, _o) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar5 = _assertIsOfSize_2(_z, 2n);
        let _m = _at_2(__SplVar5, 1n);
        let _n = _at_2(__SplVar5, 2n);
        let _k = _size_1(_self);
        return _collect_2(
          _to_2(1n, _plusSign_2(_k, _sum_1(_z))),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _d = _hyphenMinus_2(_i, _m);
            return _if_3(
              _isBetween_3(_d, 1n, _k),
              sl.annotateFunction(function () {
                /* Statements */
                return _at_2(_self, _d);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _o;
              }, []),
            );
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar6 = _assertIsOfSize_2(_z, 2n);
            let _m = _at_2(__SplVar6, 1n);
            let _n = _at_2(__SplVar6, 2n);
            let __SplVar7 = _assertIsOfSize_2(_shape_1(_self), 2n);
            let _a = _at_2(__SplVar7, 1n);
            let _b = _at_2(__SplVar7, 2n);
            let _p = _plusSign_2(_sum_1(_m), _a);
            let _q = _plusSign_2(_sum_1(_n), _b);
            return _table_3(
              sl.annotateFunction(function (_i, _j) {
                /* Statements */
                let _d = _hyphenMinus_2(_i, _at_2(_m, 1n));
                let _e = _hyphenMinus_2(_j, _at_2(_n, 1n));
                return _if_3(
                  _ampersand_2(
                    _isBetween_3(_d, 1n, _a),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _isBetween_3(_e, 1n, _b);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _at_2(_at_2(_self, _d), _e);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _o;
                  }, []),
                );
              }, ["i", "j"]),
              _to_2(1n, _p),
              _to_2(1n, _q),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "arrayPad");
          }, []),
        );
      }, []),
    );
  }, ["self", "z", "o"]),
], [
  ["arrayReshape"],
  ["self", "shape", "missingValue"],
  "eyA6c2VsZiA6c2hhcGUgOm1pc3NpbmdWYWx1ZSB8CgkJbGV0IG0gPSBzZWxmLnNpemU7CgkJbGV0IG4gPSBzaGFwZS5wcm9kdWN0OwoJCShtID0gbikuaWYgewoJCQlzZWxmLnJlc2hhcGUoc2hhcGUpCgkJfSB7CgkJCShtIDwgbikuaWYgewoJCQkJKHNlbGYuZmxhdHRlbiArKyBMaXN0KG4gLSBtLCBtaXNzaW5nVmFsdWUpKS5yZXNoYXBlKHNoYXBlKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ2FycmF5UmVzaGFwZScpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _shape, _missingValue) {
    /* Statements */
    let _m = _size_1(_self);
    let _n = _product_1(_shape);
    return _if_3(
      _equalsSign_2(_m, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _reshape_2(_self, _shape);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_m, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _reshape_2(
              _plusSignPlusSign_2(
                _flatten_1(_self),
                _List_2(_hyphenMinus_2(_n, _m), _missingValue),
              ),
              _shape,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "arrayReshape");
          }, []),
        );
      }, []),
    );
  }, ["self", "shape", "missingValue"]),
], [
  ["arrayReshape"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNlbGYuYXJyYXlSZXNoYXBlKHNoYXBlLCBuaWwpCgl9",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _arrayReshape_3(_self, _shape, null);
  }, ["self", "shape"]),
], [
  ["boustrophedonTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ib3VzdHJvcGhlZG9uVHJpYW5nbGUuY29sbGVjdChsYXN0LzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_boustrophedonTriangle_1(_self), _last_1);
  }, ["self"]),
], [
  ["boustrophedonTriangle"],
  ["a"],
  "eyA6YSB8CgkJbGV0IG0gPSBhLnNpemU7CgkJbGV0IHQgPSAxTC50byhtKS50cmlhbmd1bGFyQXJyYXkgeyA6aSA6aiB8CgkJCWFbaV0KCQl9OwoJCTFMLnRvKG0pLnRyaWFuZ3VsYXJBcnJheURvKAoJCQl7IDprIDpuIHwKCQkJCShuICE9IDFMKS5pZlRydWUgewoJCQkJCXRba11bbl0gOj0gdFtrXVtuIC0gMUxdICsgdFtrIC0gMUxdW2sgLSBuICsgMUxdCgkJCQl9CgkJCX0sCgkJCTBMCgkJKTsKCQl0Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _m = _size_1(_a);
    let _t = _triangularArray_2(
      _to_2(1n, _m),
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _at_2(_a, _i);
      }, ["i", "j"]),
    );
    _triangularArrayDo_3(
      _to_2(1n, _m),
      sl.annotateFunction(function (_k, _n) {
        /* Statements */
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(
              _at_2(_t, _k),
              _n,
              _plusSign_2(
                _at_2(_at_2(_t, _k), _hyphenMinus_2(_n, 1n)),
                _at_2(
                  _at_2(_t, _hyphenMinus_2(_k, 1n)),
                  _plusSign_2(_hyphenMinus_2(_k, _n), 1n),
                ),
              ),
            );
          }, []),
        );
      }, ["k", "n"]),
      0n,
    );
    return _t;
  }, ["a"]),
], [
  ["extendFold"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJZXh0ZW5kVXNpbmcoc2VsZiwgc2l6ZSwgYXRGb2xkLzIpCgl9",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _extendUsing_3(_self, _size, _atFold_2);
  }, ["self", "size"]),
], [
  ["extendPin"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJZXh0ZW5kVXNpbmcoc2VsZiwgc2l6ZSwgYXRQaW4vMikKCX0=",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _extendUsing_3(_self, _size, _atPin_2);
  }, ["self", "size"]),
], [
  ["extendUsing"],
  ["self", "size", "aFunction/2"],
  "eyA6c2VsZiA6c2l6ZSA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxTC50b0RvKHNpemUpIHsgOmluZGV4IHwKCQkJYW5zd2VyLmFkZCEoCgkJCQlhRnVuY3Rpb24oc2VsZiwgaW5kZXgpCgkJCSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _size, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _size, _aFunction_2",
    ); /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _size,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _addInPlace_2(_answer, _aFunction_2(_self, _index));
      }, ["index"]),
    );
    return _answer;
  }, ["self", "size", "aFunction/2"]),
], [
  ["extendWrap"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJZXh0ZW5kVXNpbmcoc2VsZiwgc2l6ZSwgYXRXcmFwLzIpCgl9",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _extendUsing_3(_self, _size, _atWrap_2);
  }, ["self", "size"]),
], [
  ["iota"],
  ["shape", "start", "step"],
  "eyA6c2hhcGUgOnN0YXJ0IDpzdGVwIHwKCQlsZXQgY291bnQgPSBzaGFwZS5wcm9kdWN0OwoJCWxldCBlbmQgPSBzdGFydCArIChjb3VudCAtIDFMICogc3RlcCk7CgkJUmFuZ2Uoc3RhcnQsIGVuZCwgc3RlcCkucmVzaGFwZShzaGFwZSkKCX0=",
  sl.annotateFunction(function (_shape, _start, _step) {
    /* Statements */
    let _count = _product_1(_shape);
    let _end = _plusSign_2(
      _start,
      _asterisk_2(_hyphenMinus_2(_count, 1n), _step),
    );
    return _reshape_2(_Range_3(_start, _end, _step), _shape);
  }, ["shape", "start", "step"]),
], [
  ["iota"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCTFMLnRvKHNoYXBlLnByb2R1Y3QpLnJlc2hhcGUoc2hhcGUpCgl9",
  sl.annotateFunction(function (_shape) {
    /* Statements */
    return _reshape_2(_to_2(1n, _product_1(_shape)), _shape);
  }, ["shape"]),
], [
  ["isVectorOf"],
  ["self", "elementType"],
  "eyA6c2VsZiA6ZWxlbWVudFR5cGUgfAoJCXNlbGYuaXNWZWN0b3IgJiB7CgkJCXNlbGYuZWxlbWVudFR5cGUgPSBlbGVtZW50VHlwZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _elementType) {
    /* Statements */
    return _ampersand_2(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_elementType_1(_self), _elementType);
      }, []),
    );
  }, ["self", "elementType"]),
], [
  ["reshape", "exclamationMark"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCWxldCBbbl0gPSBzaGFwZS5zaGFwZTsKCQkobiA9IDBMKS5pZiB7CgkJCXNlbGYuZXJyb3IoJ3Jlc2hhcGU6IG5vdCB2ZWN0b3Igb3IgZW1wdHkgc2hhcGU/JykKCQl9IHsKCQkJc2VsZgoJCQkuZmxhdHRlbgoJCQkuZXh0ZW5kV3JhcChzaGFwZS5wcm9kdWN0KQoJCQkucmVzaGFwZUxpc3Qoc2hhcGUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_shape_1(_shape), 1n);
    let _n = _at_2(__SplVar8, 1n);
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "reshape: not vector or empty shape?");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _reshapeList_2(
          _extendWrap_2(_flatten_1(_self), _product_1(_shape)),
          _shape,
        );
      }, []),
    );
  }, ["self", "shape"]),
], [
  ["reshapeLike"],
  ["self", "another"],
  "eyA6c2VsZiA6YW5vdGhlciB8CgkJbGV0IGluZGV4ID0gMUw7CgkJbGV0IGl0ZW1zID0gc2VsZi5mbGF0dGVuOwoJCWFub3RoZXIuZGVlcENvbGxlY3QgeyA6dW51c2VkSXRlbSB8CgkJCWxldCBpdGVtID0gaXRlbXMuYXRXcmFwKGluZGV4KTsKCQkJaW5kZXggOj0gaW5kZXggKyAxTDsKCQkJaXRlbQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _another) {
    /* Statements */
    let _index = 1n;
    let _items = _flatten_1(_self);
    return _deepCollect_2(
      _another,
      sl.annotateFunction(function (_unusedItem) {
        /* Statements */
        let _item = _atWrap_2(_items, _index);
        _index = _plusSign_2(_index, 1n);
        return _item;
      }, ["unusedItem"]),
    );
  }, ["self", "another"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Array", [[
  ["antidiagonalArray"],
  ["n", "f/2"],
  "eyA6biA6Zi8yIHwKCQkxTC50b0NvbGxlY3QobikgeyA6aSB8CgkJCTFMLnRvQ29sbGVjdChpKSB7IDpqIHwKCQkJCWYoaiwgaSAtIGogKyAxTCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _f_2) {
    sl.splArityCheck(_f_2, 2, "Function definition: _n, _f_2"); /* Statements */
    return _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toCollect_3(
          1n,
          _i,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _f_2(_j, _plusSign_2(_hyphenMinus_2(_i, _j), 1n));
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["n", "f/2"]),
], [
  ["iota"],
  ["count", "start", "step"],
  "eyA6Y291bnQgOnN0YXJ0IDpzdGVwIHwKCQlsZXQgZW5kID0gc3RhcnQgKyAoY291bnQgLSAxTCAqIHN0ZXApOwoJCUxpc3QoCgkJCVJhbmdlKHN0YXJ0LCBlbmQsIHN0ZXApCgkJKQoJfQ==",
  sl.annotateFunction(function (_count, _start, _step) {
    /* Statements */
    let _end = _plusSign_2(
      _start,
      _asterisk_2(_hyphenMinus_2(_count, 1n), _step),
    );
    return _List_1(_Range_3(_start, _end, _step));
  }, ["count", "start", "step"]),
], [
  ["iota"],
  ["count"],
  "eyA6Y291bnQgfAoJCWlvdGEoY291bnQsIDFMLCAxTCkKCX0=",
  sl.annotateFunction(function (_count) {
    /* Statements */
    return _iota_3(_count, 1n, 1n);
  }, ["count"]),
], [
  ["mooreNeighborhood"],
  ["dimensions", "range"],
  "eyA6ZGltZW5zaW9ucyA6cmFuZ2UgfAoJCWxldCBzaXplID0gcmFuZ2UgKiAyTCArIDFMOwoJCWxldCBsZW5ndGggPSAoc2l6ZSBeIGRpbWVuc2lvbnMpIC0gMUw7CgkJbGV0IG5laWdoYm9ycyA9IFtdOwoJCTBMLnRvRG8obGVuZ3RoIC0gMUwpIHsgOmkgfAoJCQlsZXQgbmVpZ2hib3IgPSBMaXN0KGRpbWVuc2lvbnMsIG5pbCk7CgkJCWxldCBpbmRleCA9IChpIDwgKGxlbmd0aCAvIDJMKSkuaWYgeyBpIH0geyBpICsgMUwgfTsKCQkJbmVpZ2hib3JzLmFkZCEobmVpZ2hib3IpOwoJCQkxTC50b0RvKGRpbWVuc2lvbnMpIHsgOmQgfAoJCQkJbGV0IHZhbHVlID0gaW5kZXggJSAoc2l6ZSBeIGQpOwoJCQkJbmVpZ2hib3JbZF0gOj0gdmFsdWUgLyAoc2l6ZSBeIChkIC0gMUwpKSAtIHJhbmdlOwoJCQkJaW5kZXggOj0gaW5kZXggLSB2YWx1ZQoJCQl9CgkJfTsKCQluZWlnaGJvcnMKCX0=",
  sl.annotateFunction(function (_dimensions, _range) {
    /* Statements */
    let _size = _plusSign_2(_asterisk_2(_range, 2n), 1n);
    let _length = _hyphenMinus_2(_circumflexAccent_2(_size, _dimensions), 1n);
    let _neighbors = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_length, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _neighbor = _List_2(_dimensions, null);
        let _index = _if_3(
          _lessThanSign_2(_i, _solidus_2(_length, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _i;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_i, 1n);
          }, []),
        );
        _addInPlace_2(_neighbors, _neighbor);
        return _toDo_3(
          1n,
          _dimensions,
          sl.annotateFunction(function (_d) {
            /* Statements */
            let _value = _percentSign_2(_index, _circumflexAccent_2(_size, _d));
            _putInPlace_3(
              _neighbor,
              _d,
              _hyphenMinus_2(
                _solidus_2(
                  _value,
                  _circumflexAccent_2(_size, _hyphenMinus_2(_d, 1n)),
                ),
                _range,
              ),
            );
            return _index = _hyphenMinus_2(_index, _value);
          }, ["d"]),
        );
      }, ["i"]),
    );
    return _neighbors;
  }, ["dimensions", "range"]),
], [
  ["vonNeumannNeighborhood"],
  ["dimensions", "range"],
  "eyA6ZGltZW5zaW9ucyA6cmFuZ2UgfAoJCWxldCBzaXplID0gcmFuZ2UgKiAyTCArIDFMOwoJCWxldCBpdGVyYXRpb25zID0gc2l6ZSBeIGRpbWVuc2lvbnM7CgkJbGV0IGNlbnRlciA9IChpdGVyYXRpb25zIC0gMUwpIC8vIDJMOwoJCWxldCBuZWlnaGJvcnMgPSBbXTsKCQkwTC50b0RvKGl0ZXJhdGlvbnMgLSAxTCkgeyA6aSB8CgkJCShpID0gY2VudGVyKS5pZkZhbHNlIHsKCQkJCWxldCBuZWlnaGJvciA9IExpc3QoZGltZW5zaW9ucywgbmlsKTsKCQkJCWxldCBkaXN0YW5jZSA9IDBMOwoJCQkJbGV0IHJlbWFpbmluZyA9IGk7CgkJCQkwTC50b0RvKGRpbWVuc2lvbnMgLSAxTCkgeyA6ZCB8CgkJCQkJbGV0IHJlbWFpbmRlciA9IHJlbWFpbmluZyAlIChzaXplIF4gKGQgKyAxTCkpOwoJCQkJCWxldCB2YWx1ZSA9IHJlbWFpbmRlciAvLyAoc2l6ZSBeIGQpIC0gcmFuZ2U7CgkJCQkJbmVpZ2hib3JbZCArIDFMXSA6PSB2YWx1ZTsKCQkJCQlkaXN0YW5jZSA6PSBkaXN0YW5jZSArIHZhbHVlLmFiczsKCQkJCQlyZW1haW5pbmcgOj0gIHJlbWFpbmluZyAtIHJlbWFpbmRlcgoJCQkJfTsKCQkJCShkaXN0YW5jZSA8PSByYW5nZSkuaWZUcnVlIHsKCQkJCQluZWlnaGJvcnMuYWRkIShuZWlnaGJvcikKCQkJCX0KCQkJfQoJCX07CgkJbmVpZ2hib3JzCgl9",
  sl.annotateFunction(function (_dimensions, _range) {
    /* Statements */
    let _size = _plusSign_2(_asterisk_2(_range, 2n), 1n);
    let _iterations = _circumflexAccent_2(_size, _dimensions);
    let _center = _solidusSolidus_2(_hyphenMinus_2(_iterations, 1n), 2n);
    let _neighbors = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_iterations, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifFalse_2(
          _equalsSign_2(_i, _center),
          sl.annotateFunction(function () {
            /* Statements */
            let _neighbor = _List_2(_dimensions, null);
            let _distance = 0n;
            let _remaining = _i;
            _toDo_3(
              0n,
              _hyphenMinus_2(_dimensions, 1n),
              sl.annotateFunction(function (_d) {
                /* Statements */
                let _remainder = _percentSign_2(
                  _remaining,
                  _circumflexAccent_2(_size, _plusSign_2(_d, 1n)),
                );
                let _value = _hyphenMinus_2(
                  _solidusSolidus_2(_remainder, _circumflexAccent_2(_size, _d)),
                  _range,
                );
                _putInPlace_3(_neighbor, _plusSign_2(_d, 1n), _value);
                _distance = _plusSign_2(_distance, _abs_1(_value));
                return _remaining = _hyphenMinus_2(_remaining, _remainder);
              }, ["d"]),
            );
            return _ifTrue_2(
              _lessThanSignEqualsSign_2(_distance, _range),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_neighbors, _neighbor);
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _neighbors;
  }, ["dimensions", "range"]),
]]);
_declareMethodList_3(["Function"], "Array", [[
  ["arrayReduce"],
  ["self/1", "anArray", "anInteger"],
  "eyA6c2VsZi8xIDphbkFycmF5IDphbkludGVnZXIgfAoJCShhbkludGVnZXIgPSAxTCkuaWYgewoJCQlhbkFycmF5LmNvbGxlY3Qoc2VsZi8xKQoJCX0gewoJCQkoYW5JbnRlZ2VyID0gMkwpLmlmIHsKCQkJCWFuQXJyYXkuY29sdW1uc0NvbGxlY3Qoc2VsZi8xKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ2FycmF5UmVkdWNlOiBub3QgaW1wbGVtZW50ZWQnLCBbYW5JbnRlZ2VyXSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self_1, _anArray, _anInteger) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anArray, _anInteger",
    ); /* Statements */
    return _if_3(
      _equalsSign_2(_anInteger, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_anArray, _self_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_anInteger, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _columnsCollect_2(_anArray, _self_1);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(_self, "arrayReduce: not implemented", [
              _anInteger,
            ]);
          }, []),
        );
      }, []),
    );
  }, ["self/1", "anArray", "anInteger"]),
]]);
_declareMethodList_3(["Range"], "Array", [[
  ["arrayDepth"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkxTAoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 1n;
  }, ["unused"]),
], [
  ["dimensions"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJKGsgPSAwTCkuaWYgewoJCQlbXQoJCX0gewoJCQlbc2VsZi5zaXplXQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_size_1(_self)];
      }, []),
    );
  }, ["self", "k"]),
], [
  ["dimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuc2l6ZV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_size_1(_self)];
  }, ["self"]),
], [
  ["isFloatVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50VHlwZSA9ICdGbG9hdCcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_elementType_1(_self), "Float");
  }, ["self"]),
], [
  ["rank"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["shape"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuc2l6ZV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_size_1(_self)];
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Array", [[
  ["arrayDepth"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 0n;
  }, ["self"]),
], [
  ["dimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJW10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [];
  }, ["self"]),
], [
  ["rank"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 0n;
  }, ["self"]),
], [
  ["shape"],
  ["self"],
  "eyA6c2VsZiB8CgkJW10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [];
  }, ["self"]),
]]);
_declareMethodList_3(["Range"], "Array", [[
  ["antidiagonalArray"],
  ["self", "f/2"],
  "eyA6c2VsZiA6Zi8yIHwKCQlsZXQgYSA9IHNlbGZbMUxdOwoJCXNlbGYuY29sbGVjdCB7IDppIHwKCQkJYS50b0NvbGxlY3QoaSkgeyA6aiB8CgkJCQlmKGosIGkgLSBqICsgYSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _self, _f_2",
    ); /* Statements */
    let _a = _at_2(_self, 1n);
    return _collect_2(
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toCollect_3(
          _a,
          _i,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _f_2(_j, _plusSign_2(_hyphenMinus_2(_i, _j), _a));
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["self", "f/2"]),
], [
  ["triangularArray"],
  ["self", "aFunction/2", "k"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOmsgfAoJCWxldCBhID0gc2VsZlsxTF07CgkJc2VsZi5jb2xsZWN0IHsgOm4gfAoJCQlhLnRvKG1heChhLCBuICsgaykpLmNvbGxlY3QgeyA6bSB8CgkJCQlhRnVuY3Rpb24obiwgbSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_2, _k) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _k",
    ); /* Statements */
    let _a = _at_2(_self, 1n);
    return _collect_2(
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _collect_2(
          _to_2(_a, _max_2(_a, _plusSign_2(_n, _k))),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _aFunction_2(_n, _m);
          }, ["m"]),
        );
      }, ["n"]),
    );
  }, ["self", "aFunction/2", "k"]),
], [
  ["triangularArray"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXRyaWFuZ3VsYXJBcnJheShzZWxmLCBhRnVuY3Rpb24vMiwgMEwpCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _triangularArray_3(_self, _aFunction_2, 0n);
  }, ["self", "aFunction/2"]),
], [
  ["triangularArrayDo"],
  ["self", "aFunction/2", "k"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOmsgfAoJCWxldCBhID0gc2VsZlsxTF07CgkJc2VsZi5kbyB7IDpuIHwKCQkJYS50b0RvKG1heChhLCBuICsgaykpIHsgOm0gfAoJCQkJYUZ1bmN0aW9uKG4sIG0pCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_2, _k) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _k",
    ); /* Statements */
    let _a = _at_2(_self, 1n);
    return _do_2(
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _toDo_3(
          _a,
          _max_2(_a, _plusSign_2(_n, _k)),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _aFunction_2(_n, _m);
          }, ["m"]),
        );
      }, ["n"]),
    );
  }, ["self", "aFunction/2", "k"]),
]]);
_declareMethodList_3(["List"], "Array", [[
  ["isTriangularArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IGwgPSBzZWxmLmNvbGxlY3Qoc2l6ZS8xKTsKCQlsLmhhc0VxdWFsRWxlbWVudHMoUmFuZ2UoMUwsIGssIDFMKSkgfCB7CgkJCWwuaGFzRXF1YWxFbGVtZW50cyhSYW5nZShrLCAxTCwgLTFMKSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _size_1(_self);
    let _l = _collect_2(_self, _size_1);
    return _verticalLine_2(
      _hasEqualElements_2(_l, _Range_3(1n, _k, 1n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _hasEqualElements_2(_l, _Range_3(_k, 1n, -1n));
      }, []),
    );
  }, ["self"]),
], [
  ["triangularArray"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCTFMLnRvKGspLnRyaWFuZ3VsYXJBcnJheSB7IDppIDpqIHwKCQkJYUZ1bmN0aW9uKHNlbGZbaV0sIHNlbGZbal0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _k = _size_1(_self);
    return _triangularArray_2(
      _to_2(1n, _k),
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _aFunction_2(_at_2(_self, _i), _at_2(_self, _j));
      }, ["i", "j"]),
    );
  }, ["self", "aFunction/2"]),
]]);
