/*  Requires: List Map NumericArray Float  */

_declareMethodList_3(["List", "NumericArray"], "Matrix", [[
  ["columnCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBqXSA9IHNlbGYuc2hhcGU7CgkJagoJfQ==",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let __SplUnused39 = _at_2(__SplVar1, 1n);
    let _j = _at_2(__SplVar1, 2n);
    return _j;
  },
], [
  ["isColumnVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJc2VsZi5udW1iZXJPZkNvbHVtbnMgPSAxCgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(_isMatrix_1(_self), function () {
      return _equalsSign_2(_numberOfColumns_1(_self), 1n);
    });
  },
], [
  ["isInvolutoryMatrix"],
  ["m"],
  "eyA6bSB8CgkJbS5pc1NxdWFyZU1hdHJpeCAmIHsKCQkJbGV0IGkgPSBtLmludmVyc2U7CgkJCW0uaXNWZXJ5Q2xvc2UoaSkKCQl9Cgl9",
  function (_m) {
    return _ampersand_2(_isSquareMatrix_1(_m), function () {
      let _i = _inverse_1(_m);
      return _isVeryClose_2(_m, _i);
    });
  },
], [
  ["isRowVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJc2VsZi5udW1iZXJPZlJvd3MgPSAxCgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(_isMatrix_1(_self), function () {
      return _equalsSign_2(_numberOfRows_1(_self), 1n);
    });
  },
], [
  ["isSquareMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJCW0gPSBuCgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(_isMatrix_1(_self), function () {
      let __SplVar2 = _assertIsOfSize_2(_shape_1(_self), 2n);
      let _m = _at_2(__SplVar2, 1n);
      let _n = _at_2(__SplVar2, 2n);
      return _equalsSign_2(_m, _n);
    });
  },
], [
  ["numberOfColumns"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBuXSA9IHNlbGYuZGltZW5zaW9ucygyTCk7CgkJbgoJfQ==",
  function (_self) {
    let __SplVar3 = _assertIsOfSize_2(_dimensions_2(_self, 2n), 2n);
    let __SplUnused40 = _at_2(__SplVar3, 1n);
    let _n = _at_2(__SplVar3, 2n);
    return _n;
  },
], [
  ["numberOfRows"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBfXSA9IHNlbGYuZGltZW5zaW9ucygyTCk7CgkJbQoJfQ==",
  function (_self) {
    let __SplVar4 = _assertIsOfSize_2(_dimensions_2(_self, 2n), 2n);
    let _m = _at_2(__SplVar4, 1n);
    let __SplUnused41 = _at_2(__SplVar4, 2n);
    return _m;
  },
], [
  ["rowCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBfXSA9IHNlbGYuc2hhcGU7CgkJaQoJfQ==",
  function (_self) {
    let __SplVar5 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let __SplUnused42 = _at_2(__SplVar5, 2n);
    return _i;
  },
]]);
_declareMethodList_3(["List"], "Matrix", [[
  ["antidiagonal"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJZGlhZ29uYWxPckFudGlkaWFnb25hbChzZWxmLCBrLCB0cnVlKQoJfQ==",
  function (_self, _k) {
    return _diagonalOrAntidiagonal_3(_self, _k, true);
  },
], [
  ["antidiagonal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbnRpZGlhZ29uYWwoMCkKCX0=",
  function (_self) {
    return _antidiagonal_2(_self, 0n);
  },
], [
  ["antidiagonals"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCBjXSA9IHNlbGYuc2hhcGU7CgkJUmFuZ2UoYyAtIDEsIDEgLSByLCAtMSkuY29sbGVjdCB7IDpuIHwKCQkJc2VsZi5hbnRpZGlhZ29uYWwobikKCQl9Cgl9",
  function (_self) {
    let __SplVar6 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _r = _at_2(__SplVar6, 1n);
    let _c = _at_2(__SplVar6, 2n);
    return _collect_2(
      _Range_3(_hyphenMinus_2(_c, 1n), _hyphenMinus_2(1n, _r), -1n),
      function (_n) {
        return _antidiagonal_2(_self, _n);
      },
    );
  },
], [
  ["arnoldsCatMap"],
  ["a", "k"],
  "eyA6YSA6ayB8CgkJbGV0IGIgPSBhLnNoYXBlLnplcm9lczsKCQlrLnRpbWVzUmVwZWF0IHsKCQkJYXJub2xkc0NhdE1hcEludG8hKGEsIGIpOwoJCQlbYiwgYV0gOj0gW2EsIGJdCgkJfTsKCQlhCgl9",
  function (_a, _k) {
    let _b = _zeroes_1(_shape_1(_a));
    _timesRepeat_2(_k, function () {
      _arnoldsCatMapIntoInPlace_2(_a, _b);
      return _nullaryApply_1(function () {
        let __SplVar7 = [_a, _b];
        _b = _at_2(__SplVar7, 1n);
        return _a = _at_2(__SplVar7, 2n);
      });
    });
    return _a;
  },
], [
  ["arnoldsCatMap"],
  ["a"],
  "eyA6YSB8CgkJYS5hcm5vbGRzQ2F0TWFwKDEpCgl9",
  function (_a) {
    return _arnoldsCatMap_2(_a, 1n);
  },
], [
  ["arnoldsCatMapIntoInPlace"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IFtoLCB3XSA9IGEuc2hhcGU7CgkJeyA6eCA6eSB8CgkJCWxldCBwID0gKDIgKiB4ICsgeSkubW9kKHcsIDEpOwoJCQlsZXQgcSA9ICh4ICsgeSkubW9kKGgsIDEpOwoJCQliW3FdW3BdIDo9IGFbeV1beF0KCQl9LnRhYmxlKDE6dywgMTpoKQoJfQ==",
  function (_a, _b) {
    let __SplVar8 = _assertIsOfSize_2(_shape_1(_a), 2n);
    let _h = _at_2(__SplVar8, 1n);
    let _w = _at_2(__SplVar8, 2n);
    return _table_3(
      function (_x, _y) {
        let _p = _mod_3(_plusSign_2(_asterisk_2(2n, _x), _y), _w, 1n);
        let _q = _mod_3(_plusSign_2(_x, _y), _h, 1n);
        return _putInPlace_3(_at_2(_b, _q), _p, _at_2(_at_2(_a, _y), _x));
      },
      _Range_2(1n, _w),
      _Range_2(1n, _h),
    );
  },
], [
  ["assertIsMatrix"],
  ["self", "context"],
  "eyA6c2VsZiA6Y29udGV4dCB8CgkJc2VsZi5hc3NlcnQoY29udGV4dCkgewoJCQlzZWxmLmlzTWF0cml4CgkJfQoJfQ==",
  function (_self, _context) {
    return _assert_3(_self, _context, function () {
      return _isMatrix_1(_self);
    });
  },
], [
  ["assertIsSquareMatrix"],
  ["self", "context"],
  "eyA6c2VsZiA6Y29udGV4dCB8CgkJc2VsZi5hc3NlcnQoY29udGV4dCkgewoJCQlzZWxmLmlzU3F1YXJlTWF0cml4CgkJfQoJfQ==",
  function (_self, _context) {
    return _assert_3(_self, _context, function () {
      return _isSquareMatrix_1(_self);
    });
  },
], [
  ["cayleyMengerDeterminant"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemUgLSAxOwoJCWxldCB6ID0gKC0xIF4gKG4gKyAxKSkgLyAobi5mYWN0b3JpYWwuc3F1YXJlICogKDIgXiBuKSk7CgkJKHogKiBzZWxmLmNheWxleU1lbmdlck1hdHJpeC5kZXRlcm1pbmFudCkuYWJzLnNxcnQKCX0=",
  function (_self) {
    let _n = _hyphenMinus_2(_size_1(_self), 1n);
    let _z = _solidus_2(
      _circumflexAccent_2(-1n, _plusSign_2(_n, 1n)),
      _asterisk_2(_square_1(_factorial_1(_n)), _circumflexAccent_2(2n, _n)),
    );
    return _sqrt_1(
      _abs_1(_asterisk_2(_z, _determinant_1(_cayleyMengerMatrix_1(_self)))),
    );
  },
], [
  ["cayleyMengerMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmRpc3RhbmNlTWF0cml4KAoJCQlzZWxmLAoJCQlzcXVhcmVkRXVjbGlkZWFuRGlzdGFuY2UvMgoJCSkuYXJyYXlQYWQoWzEgMDsgMSAwXSwgMSk7CgkJbVsxXVsxXSA6PSAwOwoJCW0KCX0=",
  function (_self) {
    let _m = _arrayPad_3(
      _distanceMatrix_3(_self, _self, _squaredEuclideanDistance_2),
      [[1n, 0n], [1n, 0n]],
      1n,
    );
    _putInPlace_3(_at_2(_m, 1n), 1n, 0n);
    return _m;
  },
], [
  ["centerMatrix"],
  ["self", "operand", "x"],
  "eyA6c2VsZiA6b3BlcmFuZCA6eCB8CgkJbGV0IFtyLCBjXSA9IG9wZXJhbmQ7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmNlbnRlckxpc3QoYywgeCkKCQl9LmNlbnRlckxpc3QociwgTGlzdChjLCB4KSkKCQkuY29sbGVjdChjb3B5LzEpCgl9",
  function (_self, _operand, _x) {
    let __SplVar9 = _assertIsOfSize_2(_operand, 2n);
    let _r = _at_2(__SplVar9, 1n);
    let _c = _at_2(__SplVar9, 2n);
    return _collect_2(
      _centerList_3(
        _collect_2(_self, function (_each) {
          return _centerList_3(_each, _c, _x);
        }),
        _r,
        _List_2(_c, _x),
      ),
      _copy_1,
    );
  },
], [
  ["column"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmF0TWF0cml4T3JFbGVtZW50d2lzZSB7IDplYWNoIHwKCQkJbGV0IFttLCBuXSA9IGVhY2guc2hhcGU7CgkJCWFuSW50ZWdlci5pc0JldHdlZW4oMSwgbikuaWYgewoJCQkJMS50byhtKS5jb2xsZWN0IHsgOmkgfAoJCQkJCWVhY2hbaV1bYW5JbnRlZ2VyXQoJCQkJfQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ2NvbHVtbjogaWxsZWdhbCBpbmRleCcsIFthbkludGVnZXJdKQoJCQl9CgkJfQoJfQ==",
  function (_self, _anInteger) {
    return _atMatrixOrElementwise_2(_self, function (_each) {
      let __SplVar10 = _assertIsOfSize_2(_shape_1(_each), 2n);
      let _m = _at_2(__SplVar10, 1n);
      let _n = _at_2(__SplVar10, 2n);
      return _if_3(_isBetween_3(_anInteger, 1n, _n), function () {
        return _collect_2(_to_2(1n, _m), function (_i) {
          return _at_2(_at_2(_each, _i), _anInteger);
        });
      }, function () {
        return _error_3(_self, "column: illegal index", [_anInteger]);
      });
    });
  },
], [
  ["columnVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYuY29sbGVjdChlbmNsb3NlLzEpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2NvbHVtblZlY3RvcicpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isVector_1(_self), function () {
      return _collect_2(_self, _enclose_1);
    }, function () {
      return _error_2(_self, "columnVector");
    });
  },
], [
  ["columns"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYuYXRNYXRyaXhPckVsZW1lbnR3aXNlIHsgOmVhY2ggfAoJCQlsZXQgW20sIG5dID0gZWFjaC5zaGFwZTsKCQkJYUxpc3QuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJCWVhY2guaXNCZXR3ZWVuKDEsIG4pCgkJCX0uaWYgewoJCQkJMS50byhtKS5jb2xsZWN0IHsgOmkgfAoJCQkJCWFMaXN0LmNvbGxlY3QgeyA6aiB8CgkJCQkJCWVhY2hbaV1bal0KCQkJCQl9CgkJCQl9CgkJCX0gewoJCQkJc2VsZi5lcnJvcignY29sdW1uczogaWxsZWdhbCBpbmRleCcsIFthTGlzdF0pCgkJCX0KCQl9Cgl9",
  function (_self, _aList) {
    return _atMatrixOrElementwise_2(_self, function (_each) {
      let __SplVar11 = _assertIsOfSize_2(_shape_1(_each), 2n);
      let _m = _at_2(__SplVar11, 1n);
      let _n = _at_2(__SplVar11, 2n);
      return _if_3(
        _allSatisfy_2(_aList, function (_each) {
          return _isBetween_3(_each, 1n, _n);
        }),
        function () {
          return _collect_2(_to_2(1n, _m), function (_i) {
            return _collect_2(_aList, function (_j) {
              return _at_2(_at_2(_each, _i), _j);
            });
          });
        },
        function () {
          return _error_3(_self, "columns: illegal index", [_aList]);
        },
      );
    });
  },
], [
  ["columnsCollect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBbbSwgbl0gPSBzZWxmLnNoYXBlOwoJCTEudG8obikuY29sbGVjdCB7IDppIHwKCQkJYUZ1bmN0aW9uKHNlbGYuY29sdW1uKGkpKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let __SplVar12 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar12, 1n);
    let _n = _at_2(__SplVar12, 2n);
    return _collect_2(_to_2(1n, _n), function (_i) {
      return _aFunction_1(_column_2(_self, _i));
    });
  },
], [
  ["cyclicDiagonals"],
  ["m"],
  "eyA6bSB8CgkJbGV0IFtyLCBjXSA9IG0uc2hhcGU7CgkJMTpjLmNvbGxlY3QgeyA6aSB8CgkJCTE6ci5jb2xsZWN0IHsgOmogfAoJCQkJbVtqLm1vZChyLCAxKV1bKGkgKyBqIC0gMSkubW9kKGMsIDEpXQoJCQl9CgkJfQoJfQ==",
  function (_m) {
    let __SplVar13 = _assertIsOfSize_2(_shape_1(_m), 2n);
    let _r = _at_2(__SplVar13, 1n);
    let _c = _at_2(__SplVar13, 2n);
    return _collect_2(_Range_2(1n, _c), function (_i) {
      return _collect_2(_Range_2(1n, _r), function (_j) {
        return _at_2(
          _at_2(_m, _mod_3(_j, _r, 1n)),
          _mod_3(_hyphenMinus_2(_plusSign_2(_i, _j), 1n), _c, 1n),
        );
      });
    });
  },
], [
  ["designMatrix"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBbbSwgbl0gPSBzZWxmLnNoYXBlOwoJCXNlbGYuc3VibWF0cml4KAoJCQlbMSAuLiBtXSwKCQkJWzEgLi4gbiAtIDFdCgkJKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQlbMV0gKysgYUZ1bmN0aW9uKGVhY2gpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let __SplVar14 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar14, 1n);
    let _n = _at_2(__SplVar14, 2n);
    return _collect_2(
      _submatrix_3(
        _self,
        _listRange_2(1n, _m),
        _listRange_2(1n, _hyphenMinus_2(_n, 1n)),
      ),
      function (_each) {
        return _plusSignPlusSign_2([1n], _aFunction_1(_each));
      },
    );
  },
], [
  ["diagonal"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJZGlhZ29uYWxPckFudGlkaWFnb25hbChzZWxmLCBrLCBmYWxzZSkKCX0=",
  function (_self, _k) {
    return _diagonalOrAntidiagonal_3(_self, _k, false);
  },
], [
  ["diagonal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaWFnb25hbCgwKQoJfQ==",
  function (_self) {
    return _diagonal_2(_self, 0n);
  },
], [
  ["diagonalIrregular"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50b0NvbGxlY3Qoc2VsZi5zaXplKSB7IDppIHwKCQkJc2VsZltpXVtpXQoJCX0KCX0=",
  function (_self) {
    return _toCollect_3(1n, _size_1(_self), function (_i) {
      return _at_2(_at_2(_self, _i), _i);
    });
  },
], [
  ["diagonalOrAntidiagonal"],
  ["self", "k", "antidiagonal"],
  "eyA6c2VsZiA6ayA6YW50aWRpYWdvbmFsIHwKCQlsZXQgW3IsIGNdID0gc2VsZi5zaGFwZTsKCQlsZXQgdSA9IG1pbihyLCBjKTsKCQlsZXQgdiA9IG1pbihrLCAwKTsKCQlsZXQgdyA9IG1heChrLCAwKTsKCQlsZXQgbCA9IChrIDwgMCkuaWYgeyByICsgayB9IHsgYyAtIGsgfS5taW4odSk7CgkJMS50byhsKS5jb2xsZWN0IHsgOmkgfAoJCQlsZXQgaiA9IGkgKyB3OwoJCQlsZXQgayA9IGFudGlkaWFnb25hbC5pZiB7IGMgLSBqICsgMSB9IHsgaiB9OwoJCQlzZWxmLmF0UGF0aChbaSAtIHYsIGtdKQoJCX0KCX0=",
  function (_self, _k, _antidiagonal) {
    let __SplVar15 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _r = _at_2(__SplVar15, 1n);
    let _c = _at_2(__SplVar15, 2n);
    let _u = _min_2(_r, _c);
    let _v = _min_2(_k, 0n);
    let _w = _max_2(_k, 0n);
    let _l = _min_2(
      _if_3(_lessThanSign_2(_k, 0n), function () {
        return _plusSign_2(_r, _k);
      }, function () {
        return _hyphenMinus_2(_c, _k);
      }),
      _u,
    );
    return _collect_2(_to_2(1n, _l), function (_i) {
      let _j = _plusSign_2(_i, _w);
      let _k = _if_3(_antidiagonal, function () {
        return _plusSign_2(_hyphenMinus_2(_c, _j), 1n);
      }, function () {
        return _j;
      });
      return _atPath_2(_self, [_hyphenMinus_2(_i, _v), _k]);
    });
  },
], [
  ["diagonals"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCBjXSA9IHNlbGYuc2hhcGU7CgkJKDEgLSByKS50b0NvbGxlY3QoYyAtIDEpIHsgOm4gfAoJCQlzZWxmLmRpYWdvbmFsKG4pCgkJfQoJfQ==",
  function (_self) {
    let __SplVar16 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _r = _at_2(__SplVar16, 1n);
    let _c = _at_2(__SplVar16, 2n);
    return _toCollect_3(
      _hyphenMinus_2(1n, _r),
      _hyphenMinus_2(_c, 1n),
      function (_n) {
        return _diagonal_2(_self, _n);
      },
    );
  },
], [
  ["isAntihermitianMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlcnlDbG9zZShzZWxmLmNvbmp1Z2F0ZVRyYW5zcG9zZS5uZWdhdGUpCgl9",
  function (_self) {
    return _isVeryClose_2(_self, _negate_1(_conjugateTranspose_1(_self)));
  },
], [
  ["isAntisymmetricMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeCAmIHsKCQkJc2VsZiA9IHNlbGYudHJhbnNwb3NlLm5lZ2F0ZQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isSquareMatrix_1(_self), function () {
      return _equalsSign_2(_self, _negate_1(_transpose_1(_self)));
    });
  },
], [
  ["isBandMatrix"],
  ["m", "k1", "k2"],
  "eyA6bSA6azEgOmsyIHwKCQlsZXQgW3IsIGNdID0gbS5zaGFwZTsKCQkxOnIuYWxsU2F0aXNmeSB7IDppIHwKCQkJMTpjLmFsbFNhdGlzZnkgeyA6aiB8CgkJCQkoCgkJCQkJaiA8IChpIC0gazEpIHwgewoJCQkJCQlqID4gKGkgKyBrMikKCQkJCQl9CgkJCQkpLmlmIHsKCQkJCQltW2ldW2pdID0gMAoJCQkJfSB7CgkJCQkJdHJ1ZQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_m, _k1, _k2) {
    let __SplVar17 = _assertIsOfSize_2(_shape_1(_m), 2n);
    let _r = _at_2(__SplVar17, 1n);
    let _c = _at_2(__SplVar17, 2n);
    return _allSatisfy_2(_Range_2(1n, _r), function (_i) {
      return _allSatisfy_2(_Range_2(1n, _c), function (_j) {
        return _if_3(
          _verticalLine_2(
            _lessThanSign_2(_j, _hyphenMinus_2(_i, _k1)),
            function () {
              return _greaterThanSign_2(_j, _plusSign_2(_i, _k2));
            },
          ),
          function () {
            return _equalsSign_2(_at_2(_at_2(_m, _i), _j), 0n);
          },
          function () {
            return true;
          },
        );
      });
    });
  },
], [
  ["isBisymmetricMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1N5bW1ldHJpY01hdHJpeCAmIHsKCQkJc2VsZi5pc0NlbnRyb3N5bW1ldHJpY01hdHJpeAoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isSymmetricMatrix_1(_self), function () {
      return _isCentrosymmetricMatrix_1(_self);
    });
  },
], [
  ["isCentrosymmetricMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeCAmIHsKCQkJbGV0IGUgPSBzZWxmLnNpemUuZXhjaGFuZ2VNYXRyaXg7CgkJCXNlbGYuZG90KGUpID0gZS5kb3Qoc2VsZikKCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isSquareMatrix_1(_self), function () {
      let _e = _exchangeMatrix_1(_size_1(_self));
      return _equalsSign_2(_dot_2(_self, _e), _dot_2(_e, _self));
    });
  },
], [
  ["isDiagonalMatrix"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJKHNlbGYucmFuayA9IDIpICYgewoJCQlzZWxmLmRlZXBJbmRpY2VzLmFsbFNhdGlzZnkgeyA6aW5kZXggfAoJCQkJbGV0IFtpLCBqXSA9IGluZGV4OwoJCQkJKGkgKyBrID0gaikgfCB7CgkJCQkJc2VsZltpXVtqXS5pc1ZlcnlDbG9zZSgwKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _k) {
    return _ampersand_2(_equalsSign_2(_rank_1(_self), 2n), function () {
      return _allSatisfy_2(_deepIndices_1(_self), function (_index) {
        let __SplVar18 = _assertIsOfSize_2(_index, 2n);
        let _i = _at_2(__SplVar18, 1n);
        let _j = _at_2(__SplVar18, 2n);
        return _verticalLine_2(
          _equalsSign_2(_plusSign_2(_i, _k), _j),
          function () {
            return _isVeryClose_2(_at_2(_at_2(_self, _i), _j), 0n);
          },
        );
      });
    });
  },
], [
  ["isDiagonalMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0RpYWdvbmFsTWF0cml4KDApCgl9",
  function (_self) {
    return _isDiagonalMatrix_2(_self, 0n);
  },
], [
  ["isGilbertSquare"],
  ["m"],
  "eyA6bSB8CgkJbS5pc0xhdGluU3F1YXJlICYgewoJCQlsZXQgcCA9IChtICsrIG0udHJhbnNwb3NlKS5jb2xsZWN0IHsgOnggfAoJCQkJeC5wYXJ0aXRpb24oMiwgMSkKCQkJfS5jYXRlbmF0ZS5zb3J0OwoJCQlsZXQgcSA9IG0uc2l6ZS5naWxiZXJ0U3F1YXJlRGlncmFtcy5yZXBsaWNhdGUoCgkJCQkyCgkJCSk7CgkJCXAgPSBxCgkJfQoJfQ==",
  function (_m) {
    return _ampersand_2(_isLatinSquare_1(_m), function () {
      let _p = _sort_1(
        _catenate_1(
          _collect_2(_plusSignPlusSign_2(_m, _transpose_1(_m)), function (_x) {
            return _partition_3(_x, 2n, 1n);
          }),
        ),
      );
      let _q = _replicate_2(_gilbertSquareDigrams_1(_size_1(_m)), 2n);
      return _equalsSign_2(_p, _q);
    });
  },
], [
  ["isHermitianMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlcnlDbG9zZShzZWxmLmNvbmp1Z2F0ZVRyYW5zcG9zZSkKCX0=",
  function (_self) {
    return _isVeryClose_2(_self, _conjugateTranspose_1(_self));
  },
], [
  ["isIntegerMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJc2VsZi5kZWVwQWxsU2F0aXNmeShpc0ludGVnZXJWYWx1ZWROdW1iZXIvMSkKCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isMatrix_1(_self), function () {
      return _deepAllSatisfy_2(_self, _isIntegerValuedNumber_1);
    });
  },
], [
  ["isLatinSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeCAmIHsKCQkJbGV0IHggPSBzZWxmLmZpcnN0OwoJCQkoc2VsZiArKyBzZWxmLnRyYW5zcG9zZSkuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJCWVhY2guaXNQZXJtdXRhdGlvbk9mKHgpCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isSquareMatrix_1(_self), function () {
      let _x = _first_1(_self);
      return _allSatisfy_2(
        _plusSignPlusSign_2(_self, _transpose_1(_self)),
        function (_each) {
          return _isPermutationOf_2(_each, _x);
        },
      );
    });
  },
], [
  ["isMagicSquare"],
  ["self", "requireSumBeMagicConstant"],
  "eyA6c2VsZiA6cmVxdWlyZVN1bUJlTWFnaWNDb25zdGFudCB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeCAmIHsKCQkJbGV0IHIgPSBzZWxmLm1hZ2ljU3F1YXJlU3VtbWFyeTsKCQkJbGV0IGsgPSByZXF1aXJlU3VtQmVNYWdpY0NvbnN0YW50LmlmIHsKCQkJCXJbJ3N1bSddCgkJCX0gewoJCQkJclsnZGlhZ29uYWxTdW0nXQoJCQl9OwoJCQlyWydyb3dTdW1zJ10uYWxsRXF1YWxUbyhrKSAmIHsKCQkJCXJbJ2NvbHVtblN1bXMnXS5hbGxFcXVhbFRvKGspICYgewoJCQkJCXJbJ2RpYWdvbmFsU3VtJ10gPSBrICYgewoJCQkJCQlyWydhbml0ZGlhZ29uYWxTdW0nXSA9IGsKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _requireSumBeMagicConstant) {
    return _ampersand_2(_isSquareMatrix_1(_self), function () {
      let _r = _magicSquareSummary_1(_self);
      let _k = _if_3(_requireSumBeMagicConstant, function () {
        return _at_2(_r, "sum");
      }, function () {
        return _at_2(_r, "diagonalSum");
      });
      return _ampersand_2(_allEqualTo_2(_at_2(_r, "rowSums"), _k), function () {
        return _ampersand_2(
          _allEqualTo_2(_at_2(_r, "columnSums"), _k),
          function () {
            return _ampersand_2(
              _equalsSign_2(_at_2(_r, "diagonalSum"), _k),
              function () {
                return _equalsSign_2(_at_2(_r, "anitdiagonalSum"), _k);
              },
            );
          },
        );
      });
    });
  },
], [
  ["isMagicSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hZ2ljU3F1YXJlKHRydWUpCgl9",
  function (_self) {
    return _isMagicSquare_2(_self, true);
  },
], [
  ["isMatrixOf"],
  ["self", "elementType"],
  "eyA6c2VsZiA6ZWxlbWVudFR5cGUgfAoJCShzZWxmLmFycmF5RGVwdGggPj0gMikgJiB7CgkJCXNlbGYuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJCWVhY2guZWxlbWVudFR5cGUgPSBlbGVtZW50VHlwZQoJCQl9CgkJfQoJfQ==",
  function (_self, _elementType) {
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_arrayDepth_1(_self), 2n),
      function () {
        return _allSatisfy_2(_self, function (_each) {
          return _equalsSign_2(_elementType_1(_each), _elementType);
        });
      },
    );
  },
], [
  ["isMutuallyOrthogonalLatinSquareSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoYXBlID0gc2VsZi5hbnlPbmUuc2hhcGU7CgkJc2VsZi5hbGxTYXRpc2Z5IHsgOm0gfAoJCQltLnNoYXBlID0gc2hhcGUgJiB7CgkJCQltLmlzTGF0aW5TcXVhcmUKCQkJfQoJCX0gJiB7CgkJCWxldCBjID0gU2V0KFtdLCA9KTsKCQkJc2hhcGUuc2hhcGVJbmRpY2VzLm5vbmVTYXRpc2Z5IHsgOmkgfAoJCQkJbGV0IHggPSBzZWxmLmNvbGxlY3QgeyA6bSB8CgkJCQkJbS5hdFBhdGgoaSkKCQkJCX07CgkJCQlsZXQgciA9IGMuaW5jbHVkZXMoeCk7CgkJCQlyLmlmRmFsc2UgewoJCQkJCWMuYWRkISh4KQoJCQkJfTsKCQkJCXIKCQkJfQoJCX0KCX0=",
  function (_self) {
    let _shape = _shape_1(_anyOne_1(_self));
    return _ampersand_2(
      _allSatisfy_2(_self, function (_m) {
        return _ampersand_2(_equalsSign_2(_shape_1(_m), _shape), function () {
          return _isLatinSquare_1(_m);
        });
      }),
      function () {
        let _c = _Set_2([], _equalsSign_2);
        return _noneSatisfy_2(_shapeIndices_1(_shape), function (_i) {
          let _x = _collect_2(_self, function (_m) {
            return _atPath_2(_m, _i);
          });
          let _r = _includes_2(_c, _x);
          _ifFalse_2(_r, function () {
            return _addInPlace_2(_c, _x);
          });
          return _r;
        });
      },
    );
  },
], [
  ["isPermutationMatrix"],
  ["m"],
  "eyA6bSB8CgkJbS5pc1NxdWFyZU1hdHJpeCAmIHsKCQkJbGV0IFtfLCBjXSA9IG0uc2hhcGU7CgkJCWxldCBlID0gWzBMIC0+IChjIC0gMUwpLCAxTCAtPiAxTF07CgkJCW0uYWxsU2F0aXNmeSB7IDpyIHwKCQkJCXIuc29ydGVkRWxlbWVudHMoPSkgPSBlCgkJCX0KCQl9Cgl9",
  function (_m) {
    return _ampersand_2(_isSquareMatrix_1(_m), function () {
      let __SplVar19 = _assertIsOfSize_2(_shape_1(_m), 2n);
      let __SplUnused43 = _at_2(__SplVar19, 1n);
      let _c = _at_2(__SplVar19, 2n);
      let _e = [
        _hyphenMinusGreaterThanSign_2(0n, _hyphenMinus_2(_c, 1n)),
        _hyphenMinusGreaterThanSign_2(1n, 1n),
      ];
      return _allSatisfy_2(_m, function (_r) {
        return _equalsSign_2(_sortedElements_2(_r, _equalsSign_2), _e);
      });
    });
  },
], [
  ["isSignatureMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0RpYWdvbmFsTWF0cml4ICYgewoJCQlzZWxmLmRpYWdvbmFsLmFsbFNhdGlzZnkgeyA6biB8CgkJCQluLmFicyA9IDFMCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isDiagonalMatrix_1(_self), function () {
      return _allSatisfy_2(_diagonal_1(_self), function (_n) {
        return _equalsSign_2(_abs_1(_n), 1n);
      });
    });
  },
], [
  ["isSymmetricMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeCAmIHsKCQkJc2VsZiA9IHNlbGYudHJhbnNwb3NlCgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(_isSquareMatrix_1(_self), function () {
      return _equalsSign_2(_self, _transpose_1(_self));
    });
  },
], [
  ["isTridiagonalMatrix"],
  ["m"],
  "eyA6bSB8CgkJbS5pc0JhbmRNYXRyaXgoMSwgMSkKCX0=",
  function (_m) {
    return _isBandMatrix_3(_m, 1n, 1n);
  },
], [
  ["magicSquareSummary"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG11ID0gbiAqIChuICogbiArIDEpIC8gMjsKCQlsZXQgdiA9IExpc3QobiwgMSk7CgkJKAoJCQlzdW06IG11LAoJCQlyb3dTdW1zOiBzZWxmLmRvdCh2KSwKCQkJY29sdW1uU3Vtczogdi5kb3Qoc2VsZiksCgkJCWRpYWdvbmFsU3VtOiBzZWxmLmRpYWdvbmFsLnN1bSwKCQkJYW5pdGRpYWdvbmFsU3VtOiBzZWxmLmFudGlkaWFnb25hbC5zdW0sCgkJCXJhbms6IHNlbGYubWF0cml4UmFuawoJCSkKCX0=",
  function (_self) {
    let _n = _size_1(_self);
    let _mu = _solidus_2(
      _asterisk_2(_n, _plusSign_2(_asterisk_2(_n, _n), 1n)),
      2n,
    );
    let _v = _List_2(_n, 1n);
    return _Record_1([
      ["sum", _mu],
      ["rowSums", _dot_2(_self, _v)],
      ["columnSums", _dot_2(_v, _self)],
      ["diagonalSum", _sum_1(_diagonal_1(_self))],
      ["anitdiagonalSum", _sum_1(_antidiagonal_1(_self))],
      ["rank", _matrixRank_1(_self)],
    ]);
  },
], [
  ["matrixNeighbours"],
  ["shape", "n", "c"],
  "eyA6c2hhcGUgOm4gOmMgfAoJCW4uY29sbGVjdFRoZW5TZWxlY3QgeyA6eCB8CgkJCWMgKyB4CgkJfSB7IDp4IHwKCQkJeFsxXS5pc0JldHdlZW4oMSwgc2hhcGVbMV0pICYgewoJCQkJeFsyXS5pc0JldHdlZW4oMSwgc2hhcGVbMl0pCgkJCX0KCQl9Cgl9",
  function (_shape, _n, _c) {
    return _collectThenSelect_3(_n, function (_x) {
      return _plusSign_2(_c, _x);
    }, function (_x) {
      return _ampersand_2(
        _isBetween_3(_at_2(_x, 1n), 1n, _at_2(_shape, 1n)),
        function () {
          return _isBetween_3(_at_2(_x, 2n), 1n, _at_2(_shape, 2n));
        },
      );
    });
  },
], [
  ["matrixNeighboursDo"],
  ["shape", "n", "c", "f/2"],
  "eyA6c2hhcGUgOm4gOmMgOmYvMiB8CgkJbWF0cml4TmVpZ2hib3VycyhzaGFwZSwgbiwgYykuZG8geyA6aSB8CgkJCWYoaVsxXSwgaVsyXSkKCQl9Cgl9",
  function (_shape, _n, _c, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _shape, _n, _c, _f_2",
    );

    return _do_2(_matrixNeighbours_3(_shape, _n, _c), function (_i) {
      return _f_2(_at_2(_i, 1n), _at_2(_i, 2n));
    });
  },
], [
  ["matrixPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRyaXhQcmludFN0cmluZyg0KQoJfQ==",
  function (_self) {
    return _matrixPrintString_2(_self, 4n);
  },
], [
  ["matrixPrintString"],
  ["self", "decimalPlaces"],
  "eyA6c2VsZiA6ZGVjaW1hbFBsYWNlcyB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IHByaW50LzEgPSBzZWxmLmlzSW50ZWdlck1hdHJpeC5pZiB7CgkJCWludGVnZXJTdHJpbmcvMQoJCX0gewoJCQl7IDpuIHwKCQkJCW4uZGVjaW1hbFN0cmluZ1RvU2NhbGUoZGVjaW1hbFBsYWNlcykKCQkJfQoJCX07CgkJbGV0IGhlYWRlciA9IFttLCAnw5cnLCBuXS5zdHJpbmdKb2luOwoJCWxldCB0YWJsZSA9IHNlbGYuZGVlcENvbGxlY3QocHJpbnQvMSk7CgkJbGV0IGNvbHVtbldpZHRoID0gdGFibGUuZmxhdHRlbi5jb2xsZWN0KHNpemUvMSkubWF4OwoJCWxldCB0ZXh0ID0gdGFibGUuY29sbGVjdCB7IDpyb3cgfAoJCQknICAgJyArKyByb3cuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2gucGFkTGVmdChbY29sdW1uV2lkdGhdLCAnICcpCgkJCX0uc3RyaW5nSm9pbignICAgJykKCQl9OwoJCShbaGVhZGVyLyosICcgICAnKi9dICsrIHRleHQpLnVubGluZXMKCX0=",
  function (_self, _decimalPlaces) {
    let __SplVar20 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar20, 1n);
    let _n = _at_2(__SplVar20, 2n);
    let _print_1 = _if_3(_isIntegerMatrix_1(_self), function () {
      return _integerString_1;
    }, function () {
      return function (_n) {
        return _decimalStringToScale_2(_n, _decimalPlaces);
      };
    });
    sl.splArityCheck(
      _print_1,
      1,
      "Initializer: _print_1",
    );
    let _header = _stringJoin_1([_m, "×", _n]);
    let _table = _deepCollect_2(_self, _print_1);
    let _columnWidth = _max_1(_collect_2(_flatten_1(_table), _size_1));
    let _text = _collect_2(_table, function (_row) {
      return _plusSignPlusSign_2(
        "   ",
        _stringJoin_2(
          _collect_2(_row, function (_each) {
            return _padLeft_3(_each, [_columnWidth], " ");
          }),
          "   ",
        ),
      );
    });
    return _unlines_1(_plusSignPlusSign_2([_header], _text));
  },
], [
  ["matrixRotate"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCTBMIC0+IHsgc2VsZi5jb3B5IH0sCgkJCQkxTCAtPiB7IHNlbGYudHJhbnNwb3NlLnJldmVyc2UgfSwKCQkJCTJMIC0+IHsgc2VsZi5yZXZlcnNlLmNvbGxlY3QocmV2ZXJzZS8xKSB9LAoJCQkJM0wgLT4geyBzZWxmLnRyYW5zcG9zZS5jb2xsZWN0KHJldmVyc2UvMSkgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+Pm1hdHJpeFJvdGF0ZTogayBub3QgMCwxLDIsMycpCgkJfQoJfQ==",
  function (_self, _k) {
    return _caseOf_3(_k, [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _copy_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _reverse_1(_transpose_1(_self));
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _collect_2(_reverse_1(_self), _reverse_1);
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return _collect_2(_transpose_1(_self), _reverse_1);
      }),
    ], function () {
      return _error_2(_self, "List>>matrixRotate: k not 0,1,2,3");
    });
  },
], [
  ["matrixRotate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRyaXhSb3RhdGUoMUwpCgl9",
  function (_self) {
    return _matrixRotate_2(_self, 1n);
  },
], [
  ["repeatMatrix"],
  ["self", "d"],
  "eyA6c2VsZiA6ZCB8CgkJbGV0IGsgPSBkLnNpemU7CgkJbGV0IG0gPSBzZWxmOwoJCTFMLnRvRG8oaykgeyA6aSB8CgkJCW0gOj0gTGlzdChkW2ldLCBtKS5qb2luKGkpCgkJfTsKCQltCgl9",
  function (_self, _d) {
    let _k = _size_1(_d);
    let _m = _self;
    _toDo_3(1n, _k, function (_i) {
      return _m = _join_2(_List_2(_at_2(_d, _i), _m), _i);
    });
    return _m;
  },
], [
  ["row"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmF0TWF0cml4T3JFbGVtZW50d2lzZSB7IDplYWNoIHwKCQkJbGV0IFttLCBuXSA9IGVhY2guc2hhcGU7CgkJCWFuSW50ZWdlci5pc0JldHdlZW4oMUwsIG0pLmlmIHsKCQkJCWVhY2hbYW5JbnRlZ2VyXQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ3JvdzogaWxsZWdhbCBpbmRleCcsIFthbkludGVnZXJdKQoJCQl9CgkJfQoJfQ==",
  function (_self, _anInteger) {
    return _atMatrixOrElementwise_2(_self, function (_each) {
      let __SplVar21 = _assertIsOfSize_2(_shape_1(_each), 2n);
      let _m = _at_2(__SplVar21, 1n);
      let _n = _at_2(__SplVar21, 2n);
      return _if_3(_isBetween_3(_anInteger, 1n, _m), function () {
        return _at_2(_each, _anInteger);
      }, function () {
        return _error_3(_self, "row: illegal index", [_anInteger]);
      });
    });
  },
], [
  ["rowVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCVtzZWxmXQoJCX0gewoJCQlzZWxmLmVycm9yKCdyb3dWZWN0b3InKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isVector_1(_self), function () {
      return [_self];
    }, function () {
      return _error_2(_self, "rowVector");
    });
  },
], [
  ["rows"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYuYXRNYXRyaXhPckVsZW1lbnR3aXNlIHsgOmVhY2ggfAoJCQlsZXQgW20sIG5dID0gZWFjaC5zaGFwZTsKCQkJYUxpc3QuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJCWVhY2guaXNCZXR3ZWVuKDEsIG0pCgkJCX0uaWYgewoJCQkJZWFjaC5hdEFsbChhTGlzdCkKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdyb3dzOiBpbGxlZ2FsIGluZGV4JywgW2FMaXN0XSkKCQkJfQoJCX0KCX0=",
  function (_self, _aList) {
    return _atMatrixOrElementwise_2(_self, function (_each) {
      let __SplVar22 = _assertIsOfSize_2(_shape_1(_each), 2n);
      let _m = _at_2(__SplVar22, 1n);
      let _n = _at_2(__SplVar22, 2n);
      return _if_3(
        _allSatisfy_2(_aList, function (_each) {
          return _isBetween_3(_each, 1n, _m);
        }),
        function () {
          return _atAll_2(_each, _aList);
        },
        function () {
          return _error_3(_self, "rows: illegal index", [_aList]);
        },
      );
    });
  },
], [
  ["submatrix"],
  ["self", "r", "c"],
  "eyA6c2VsZiA6ciA6YyB8CgkJeyA6aSA6aiB8CgkJCXNlbGZbaV1bal0KCQl9LnRhYmxlKHIsIGMpCgl9",
  function (_self, _r, _c) {
    return _table_3(
      function (_i, _j) {
        return _at_2(_at_2(_self, _i), _j);
      },
      _r,
      _c,
    );
  },
]]);
_declareMethodList_3(["List"], "Matrix", [[
  ["antidiagonalMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IGFuc3dlciA9IFtrLCBrXS56ZXJvTWF0cml4OwoJCTEudG9EbyhrKSB7IDplYWNoIHwKCQkJYW5zd2VyW2sgLSBlYWNoICsgMV1bZWFjaF0gOj0gc2VsZltrIC0gZWFjaCArIDFdCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _k = _size_1(_self);
    let _answer = _zeroMatrix_1([_k, _k]);
    _toDo_3(1n, _k, function (_each) {
      return _putInPlace_3(
        _at_2(_answer, _plusSign_2(_hyphenMinus_2(_k, _each), 1n)),
        _each,
        _at_2(_self, _plusSign_2(_hyphenMinus_2(_k, _each), 1n)),
      );
    });
    return _answer;
  },
], [
  ["binaryMatrix"],
  ["onesMatrix", "shape"],
  "eyA6b25lc01hdHJpeCA6c2hhcGUgfAoJCWxldCBbbSwgbl0gPSBzaGFwZTsKCQlsZXQgYW5zd2VyID0gc2hhcGUuemVyb01hdHJpeDsKCQkxLnRvRG8obSkgeyA6aSB8CgkJCW9uZXNNYXRyaXhbaV0uZG8geyA6aiB8CgkJCQlhbnN3ZXJbaV1bal0gOj0gMQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_onesMatrix, _shape) {
    let __SplVar23 = _assertIsOfSize_2(_shape, 2n);
    let _m = _at_2(__SplVar23, 1n);
    let _n = _at_2(__SplVar23, 2n);
    let _answer = _zeroMatrix_1(_shape);
    _toDo_3(1n, _m, function (_i) {
      return _do_2(_at_2(_onesMatrix, _i), function (_j) {
        return _putInPlace_3(_at_2(_answer, _i), _j, 1n);
      });
    });
    return _answer;
  },
], [
  ["binaryMatrix"],
  ["onesMatrix"],
  "eyA6b25lc01hdHJpeCB8CgkJbGV0IG0gPSBvbmVzTWF0cml4LnNpemU7CgkJbGV0IG4gPSBvbmVzTWF0cml4LmNhdGVuYXRlLm1heDsKCQlvbmVzTWF0cml4LmJpbmFyeU1hdHJpeChbbSwgbl0pCgl9",
  function (_onesMatrix) {
    let _m = _size_1(_onesMatrix);
    let _n = _max_1(_catenate_1(_onesMatrix));
    return _binaryMatrix_2(_onesMatrix, [_m, _n]);
  },
], [
  ["blockDiagonalMatrix"],
  ["d"],
  "eyA6ZCB8CgkJbGV0IG4gPSBkLnNpemU7CgkJbGV0IHMgPSBkLmNvbGxlY3Qoc2hhcGUvMSk7CgkJbGV0IGFuc3dlciA9IFtdOwoJCTEudG9EbyhuKSB7IDppIHwKCQkJMS50b0RvKGRbaV0uc2l6ZSkgeyA6aiB8CgkJCQlhbnN3ZXIuYWRkISgKCQkJCQkxLnRvKG4pLmNvbGxlY3RDYXRlbmF0ZSB7IDprIHwKCQkJCQkJKGkgPSBrKS5pZiB7CgkJCQkJCQlkW2ldW2pdCgkJCQkJCX0gewoJCQkJCQkJTGlzdChzW2tdWzJdLCAwKQoJCQkJCQl9CgkJCQkJfQoJCQkJKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_d) {
    let _n = _size_1(_d);
    let _s = _collect_2(_d, _shape_1);
    let _answer = [];
    _toDo_3(1n, _n, function (_i) {
      return _toDo_3(1n, _size_1(_at_2(_d, _i)), function (_j) {
        return _addInPlace_2(
          _answer,
          _collectCatenate_2(_to_2(1n, _n), function (_k) {
            return _if_3(_equalsSign_2(_i, _k), function () {
              return _at_2(_at_2(_d, _i), _j);
            }, function () {
              return _List_2(_at_2(_at_2(_s, _k), 2n), 0n);
            });
          }),
        );
      });
    });
    return _answer;
  },
], [
  ["circulantMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmLnNpemUpLmNvbGxlY3QgeyA6aSB8CgkJCXNlbGYucm90YXRlUmlnaHQoaSkKCQl9Cgl9",
  function (_self) {
    return _collect_2(_to_2(1n, _size_1(_self)), function (_i) {
      return _rotateRight_2(_self, _i);
    });
  },
], [
  ["condensedDistanceMatrix"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxLnRvRG8oayAtIDEpIHsgOmkgfAoJCQlsZXQgcm93ID0gW107CgkJCShpICsgMSkudG9EbyhrKSB7IDpqIHwKCQkJCXJvdy5hZGQhKGFGdW5jdGlvbihzZWxmW2ldLCBzZWxmW2pdKSkKCQkJfTsKCQkJYW5zd2VyLmFkZCEocm93KQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _k = _size_1(_self);
    let _answer = [];
    _toDo_3(1n, _hyphenMinus_2(_k, 1n), function (_i) {
      let _row = [];
      _toDo_3(_plusSign_2(_i, 1n), _k, function (_j) {
        return _addInPlace_2(
          _row,
          _aFunction_2(_at_2(_self, _i), _at_2(_self, _j)),
        );
      });
      return _addInPlace_2(_answer, _row);
    });
    return _answer;
  },
], [
  ["diagonalMatrix"],
  ["self", "k", "shape"],
  "eyA6c2VsZiA6ayA6c2hhcGUgfAoJCWxldCBbbSwgbl0gPSBzaGFwZTsKCQlsZXQgciA9IGsubWluKDApLmFiczsKCQlsZXQgYyA9IGsubWF4KDApOwoJCWxldCBhbnN3ZXIgPSBbbSwgbl0uemVyb01hdHJpeDsKCQkxLnRvRG8oc2VsZi5zaXplKSB7IDplYWNoIHwKCQkJYW5zd2VyW2VhY2ggKyByXVtlYWNoICsgY10gOj0gc2VsZltlYWNoXQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _k, _shape) {
    let __SplVar24 = _assertIsOfSize_2(_shape, 2n);
    let _m = _at_2(__SplVar24, 1n);
    let _n = _at_2(__SplVar24, 2n);
    let _r = _abs_1(_min_2(_k, 0n));
    let _c = _max_2(_k, 0n);
    let _answer = _zeroMatrix_1([_m, _n]);
    _toDo_3(1n, _size_1(_self), function (_each) {
      return _putInPlace_3(
        _at_2(_answer, _plusSign_2(_each, _r)),
        _plusSign_2(_each, _c),
        _at_2(_self, _each),
      );
    });
    return _answer;
  },
], [
  ["diagonalMatrix"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IG4gPSBzZWxmLnNpemUgKyBrLmFiczsKCQlzZWxmLmRpYWdvbmFsTWF0cml4KGssIFtuIG5dKQoJfQ==",
  function (_self, _k) {
    let _n = _plusSign_2(_size_1(_self), _abs_1(_k));
    return _diagonalMatrix_3(_self, _k, [_n, _n]);
  },
], [
  ["diagonalMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaWFnb25hbE1hdHJpeCgwKQoJfQ==",
  function (_self) {
    return _diagonalMatrix_2(_self, 0n);
  },
], [
  ["distanceMatrix"],
  ["u", "v", "aFunction/2"],
  "eyA6dSA6diA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbi8yLnRhYmxlKHUsIHYpCgl9",
  function (_u, _v, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _u, _v, _aFunction_2",
    );

    return _table_3(_aFunction_2, _u, _v);
  },
], [
  ["distanceMatrix"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJZGlzdGFuY2VNYXRyaXgodSwgdiwgZXVjbGlkZWFuRGlzdGFuY2UvMikKCX0=",
  function (_u, _v) {
    return _distanceMatrix_3(_u, _v, _euclideanDistance_2);
  },
], [
  ["distanceMatrix"],
  ["u"],
  "eyA6dSB8CgkJZGlzdGFuY2VNYXRyaXgodSwgdSkKCX0=",
  function (_u) {
    return _distanceMatrix_2(_u, _u);
  },
], [
  ["gaussianMatrix"],
  ["r", "sigma"],
  "eyA6ciA6c2lnbWEgfAoJCWxldCBbcjEsIHIyXSA9IHI7CgkJbGV0IFtzaWdtYTEsIHNpZ21hMl0gPSBzaWdtYTsKCQlsZXQgcCA9ICgtMC41ICogW3IxLi0gLi4gIHIxXS5zcXVhcmUgLyBzaWdtYTEuc3F1YXJlKS5leHA7CgkJbGV0IHEgPSAoLTAuNSAqIFtyMi4tIC4uICByMl0uc3F1YXJlIC8gc2lnbWEyLnNxdWFyZSkuZXhwOwoJCWxldCBrID0gcC5vdXRlclByb2R1Y3QocSk7CgkJayAvIGsuZGVlcFN1bQoJfQ==",
  function (_r, _sigma) {
    let __SplVar25 = _assertIsOfSize_2(_r, 2n);
    let _r1 = _at_2(__SplVar25, 1n);
    let _r2 = _at_2(__SplVar25, 2n);
    let __SplVar26 = _assertIsOfSize_2(_sigma, 2n);
    let _sigma1 = _at_2(__SplVar26, 1n);
    let _sigma2 = _at_2(__SplVar26, 2n);
    let _p = _exp_1(
      _solidus_2(
        _asterisk_2(-0.5, _square_1(_listRange_2(_hyphenMinus_1(_r1), _r1))),
        _square_1(_sigma1),
      ),
    );
    let _q = _exp_1(
      _solidus_2(
        _asterisk_2(-0.5, _square_1(_listRange_2(_hyphenMinus_1(_r2), _r2))),
        _square_1(_sigma2),
      ),
    );
    let _k = _outerProduct_2(_p, _q);
    return _solidus_2(_k, _deepSum_1(_k));
  },
], [
  ["helicalScanIndicesDo"],
  ["shape", "step", "aFunction/3"],
  "eyA6c2hhcGUgOnN0ZXAgOmFGdW5jdGlvbi8zIHwKCQlsZXQgW3IsIGNdID0gc2hhcGU7CgkJbGV0IFtwLCBxXSA9IHN0ZXA7CgkJbGV0IGkgPSAxOwoJCWxldCBqID0gMTsKCQlsZXQgayA9IDE7CgkJKHIgKiBjKS50aW1lc1JlcGVhdCB7CgkJCWFGdW5jdGlvbihpLCBqLCBrKTsKCQkJaSA6PSAoaSArIHApLm1vZChyLCAxKTsKCQkJaiA6PSAoaiArIHEpLm1vZChjLCAxKTsKCQkJayA6PSBrICsgMQoJCX0KCX0=",
  function (_shape, _step, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _shape, _step, _aFunction_3",
    );

    let __SplVar27 = _assertIsOfSize_2(_shape, 2n);
    let _r = _at_2(__SplVar27, 1n);
    let _c = _at_2(__SplVar27, 2n);
    let __SplVar28 = _assertIsOfSize_2(_step, 2n);
    let _p = _at_2(__SplVar28, 1n);
    let _q = _at_2(__SplVar28, 2n);
    let _i = 1n;
    let _j = 1n;
    let _k = 1n;
    return _timesRepeat_2(_asterisk_2(_r, _c), function () {
      _aFunction_3(_i, _j, _k);
      _i = _mod_3(_plusSign_2(_i, _p), _r, 1n);
      _j = _mod_3(_plusSign_2(_j, _q), _c, 1n);
      return _k = _plusSign_2(_k, 1n);
    });
  },
], [
  ["helicalScanMatrix"],
  ["self", "shape", "step"],
  "eyA6c2VsZiA6c2hhcGUgOnN0ZXAgfAoJCWxldCBtID0gc2hhcGUuY29uc3RhbnRBcnJheShuaWwpOwoJCXNoYXBlLmhlbGljYWxTY2FuSW5kaWNlc0RvKHN0ZXApIHsgOmkgOmogOmsgfAoJCQltW2ldW2pdIDo9IHNlbGZba10KCQl9OwoJCW0KCX0=",
  function (_self, _shape, _step) {
    let _m = _constantArray_2(_shape, null);
    _helicalScanIndicesDo_3(_shape, _step, function (_i, _j, _k) {
      return _putInPlace_3(_at_2(_m, _i), _j, _at_2(_self, _k));
    });
    return _m;
  },
], [
  ["helicalScanMatrix"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNlbGYuaGVsaWNhbFNjYW5NYXRyaXgoc2hhcGUsIFsxIDFdKQoJfQ==",
  function (_self, _shape) {
    return _helicalScanMatrix_3(_self, _shape, [1n, 1n]);
  },
], [
  ["helicalScanMatrixData"],
  ["self", "step"],
  "eyA6c2VsZiA6c3RlcCB8CgkJbGV0IHNoYXBlID0gc2VsZi5zaGFwZTsKCQlsZXQgYSA9IExpc3Qoc2hhcGUucHJvZHVjdCwgbmlsKTsKCQlzaGFwZS5oZWxpY2FsU2NhbkluZGljZXNEbyhzdGVwKSB7IDppIDpqIDprIHwKCQkJYVtrXSA6PSBzZWxmW2ldW2pdCgkJfTsKCQlhCgl9",
  function (_self, _step) {
    let _shape = _shape_1(_self);
    let _a = _List_2(_product_1(_shape), null);
    _helicalScanIndicesDo_3(_shape, _step, function (_i, _j, _k) {
      return _putInPlace_3(_a, _k, _at_2(_at_2(_self, _i), _j));
    });
    return _a;
  },
], [
  ["helicalScanMatrixData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxpY2FsU2Nhbk1hdHJpeERhdGEoWzEgMV0pCgl9",
  function (_self) {
    return _helicalScanMatrixData_2(_self, [1n, 1n]);
  },
], [
  ["identityMatrix"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCWxldCBbbSwgbl0gPSBzaGFwZTsKCQlsZXQgYW5zd2VyID0gW20sIG5dLnplcm9NYXRyaXg7CgkJMS50b0RvKG4ubWluKG0pKSB7IDplYWNoIHwKCQkJYW5zd2VyW2VhY2hdW2VhY2hdIDo9IDFMCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_shape) {
    let __SplVar29 = _assertIsOfSize_2(_shape, 2n);
    let _m = _at_2(__SplVar29, 1n);
    let _n = _at_2(__SplVar29, 2n);
    let _answer = _zeroMatrix_1([_m, _n]);
    _toDo_3(1n, _min_2(_n, _m), function (_each) {
      return _putInPlace_3(_at_2(_answer, _each), _each, 1n);
    });
    return _answer;
  },
], [
  ["krenekRotationalArray"],
  ["a", "m"],
  "eyA6YSA6bSB8CgkJMC50b0NvbGxlY3QoYS5zaXplIC0gMSkgeyA6aSB8CgkJCWxldCBiID0gYS5yb3RhdGVMZWZ0KGkpOwoJCQliIC0gYlsxXSArIGFbMV0gJSBtCgkJfQoJfQ==",
  function (_a, _m) {
    return _toCollect_3(0n, _hyphenMinus_2(_size_1(_a), 1n), function (_i) {
      let _b = _rotateLeft_2(_a, _i);
      return _percentSign_2(
        _plusSign_2(_hyphenMinus_2(_b, _at_2(_b, 1n)), _at_2(_a, 1n)),
        _m,
      );
    });
  },
], [
  ["singleEntryMatrix"],
  ["shape", "index", "x"],
  "eyA6c2hhcGUgOmluZGV4IDp4IHwKCQlsZXQgbSA9IHNoYXBlLnplcm9NYXRyaXg7CgkJbS5hdFBhdGhQdXQhKGluZGV4LCB4KTsKCQltCgl9",
  function (_shape, _index, _x) {
    let _m = _zeroMatrix_1(_shape);
    _atPathPutInPlace_3(_m, _index, _x);
    return _m;
  },
], [
  ["zeroMatrix"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCXNoYXBlLmNvbnN0YW50QXJyYXkoMEwpCgl9",
  function (_shape) {
    return _constantArray_2(_shape, 0n);
  },
], [
  ["zigzagIndices"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCWxldCBbciwgY10gPSBzaGFwZTsKCQlsZXQgaCA9IDA7CgkJbGV0IHYgPSAwOwoJCWxldCBvID0gW107CgkJbGV0IHN0ZXAgPSB7IDphIDpiIHwKCQkJby5hZGQhKFt2ICsgMSwgaCArIDFdKTsKCQkJdiA6PSB2ICsgYTsKCQkJaCA6PSBoICsgYgoJCX07CgkJeyB2IDwgciAmIHsgaCA8IGMgfSB9LndoaWxlVHJ1ZSB7CgkJCSgoKGggKyB2KSAlIDIpID0gMCkuaWYgewoJCQkJKHYgPSAwKS5pZiB7CgkJCQkJKGggPSAoYyAtIDEpKS5pZiB7CgkJCQkJCXN0ZXAoMSwgMCkKCQkJCQl9IHsKCQkJCQkJc3RlcCgwLCAxKQoJCQkJCX0KCQkJCX0gewoJCQkJCShoID0gKGMgLSAxKSAmIHsgdiA8IHIgfSkuaWYgewoJCQkJCQlzdGVwKDEsIDApCgkJCQkJfSB7CgkJCQkJCXN0ZXAoLTEsIDEpCgkJCQkJfQoJCQkJfQoJCQl9IHsKCQkJCSh2ID0gKHIgLSAxKSAmIHsgaCA8PSAoYyAtIDEpIH0pLmlmIHsKCQkJCQlzdGVwKDAsIDEpCgkJCQl9IHsKCQkJCQkoaCA9IDApLmlmIHsKCQkJCQkJKHYgPSAociAtIDEpKS5pZiB7CgkJCQkJCQlzdGVwKDAsIDEpCgkJCQkJCX0gewoJCQkJCQkJc3RlcCgxLCAwKQoJCQkJCQl9CgkJCQkJfSB7CgkJCQkJCXN0ZXAoMSwgLTEpCgkJCQkJfQoJCQkJfTsKCQkJCSh2ID0gKHIgLSAxKSAmIHsgaCA9IChjIC0gMSkgfSkuaWZUcnVlIHsKCQkJCQlzdGVwKDEsIDEpCgkJCQl9CgkJCX0KCQl9OwoJCW8KCX0=",
  function (_shape) {
    let __SplVar30 = _assertIsOfSize_2(_shape, 2n);
    let _r = _at_2(__SplVar30, 1n);
    let _c = _at_2(__SplVar30, 2n);
    let _h = 0n;
    let _v = 0n;
    let _o = [];
    let _step_2 = function (_a, _b) {
      _addInPlace_2(_o, [_plusSign_2(_v, 1n), _plusSign_2(_h, 1n)]);
      _v = _plusSign_2(_v, _a);
      return _h = _plusSign_2(_h, _b);
    };
    sl.splArityCheck(
      _step_2,
      2,
      "Initializer: _step_2",
    );
    _whileTrue_2(function () {
      return _ampersand_2(_lessThanSign_2(_v, _r), function () {
        return _lessThanSign_2(_h, _c);
      });
    }, function () {
      return _if_3(
        _equalsSign_2(_percentSign_2(_plusSign_2(_h, _v), 2n), 0n),
        function () {
          return _if_3(_equalsSign_2(_v, 0n), function () {
            return _if_3(
              _equalsSign_2(_h, _hyphenMinus_2(_c, 1n)),
              function () {
                return _step_2(1n, 0n);
              },
              function () {
                return _step_2(0n, 1n);
              },
            );
          }, function () {
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_h, _hyphenMinus_2(_c, 1n)),
                function () {
                  return _lessThanSign_2(_v, _r);
                },
              ),
              function () {
                return _step_2(1n, 0n);
              },
              function () {
                return _step_2(-1n, 1n);
              },
            );
          });
        },
        function () {
          _if_3(
            _ampersand_2(
              _equalsSign_2(_v, _hyphenMinus_2(_r, 1n)),
              function () {
                return _lessThanSignEqualsSign_2(_h, _hyphenMinus_2(_c, 1n));
              },
            ),
            function () {
              return _step_2(0n, 1n);
            },
            function () {
              return _if_3(_equalsSign_2(_h, 0n), function () {
                return _if_3(
                  _equalsSign_2(_v, _hyphenMinus_2(_r, 1n)),
                  function () {
                    return _step_2(0n, 1n);
                  },
                  function () {
                    return _step_2(1n, 0n);
                  },
                );
              }, function () {
                return _step_2(1n, -1n);
              });
            },
          );
          return _ifTrue_2(
            _ampersand_2(
              _equalsSign_2(_v, _hyphenMinus_2(_r, 1n)),
              function () {
                return _equalsSign_2(_h, _hyphenMinus_2(_c, 1n));
              },
            ),
            function () {
              return _step_2(1n, 1n);
            },
          );
        },
      );
    });
    return _o;
  },
], [
  ["zigzagMatrix"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCWxldCBpID0gMTsKCQlsZXQgYW5zd2VyID0gc2hhcGUuemVyb01hdHJpeDsKCQlzaGFwZS56aWd6YWdJbmRpY2VzLmRvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYXRQYXRoUHV0IShlYWNoLCBpKTsKCQkJaSA6PSBpICsgMQoJCX07CgkJYW5zd2VyCgl9",
  function (_shape) {
    let _i = 1n;
    let _answer = _zeroMatrix_1(_shape);
    _do_2(_zigzagIndices_1(_shape), function (_each) {
      _atPathPutInPlace_3(_answer, _each, _i);
      return _i = _plusSign_2(_i, 1n);
    });
    return _answer;
  },
], [
  ["zigzagScan"],
  ["m"],
  "eyA6bSB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW0uc2hhcGUuemlnemFnSW5kaWNlcy5kbyB7IDppIHwKCQkJYW5zd2VyLmFkZCEobS5hdFBhdGgoaSkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_m) {
    let _answer = [];
    _do_2(_zigzagIndices_1(_shape_1(_m)), function (_i) {
      return _addInPlace_2(_answer, _atPath_2(_m, _i));
    });
    return _answer;
  },
]]);
_declareMethodList_3(["Integer"], "Matrix", [[
  ["antidiagonalRank"],
  ["y", "x"],
  "eyA6eSA6eCB8CgkJKHggKyB5IC0gMkwpICogKHggKyB5IC0gMUwpIC8vIDJMICsgeQoJfQ==",
  function (_y, _x) {
    return _plusSign_2(
      _solidusSolidus_2(
        _asterisk_2(
          _hyphenMinus_2(_plusSign_2(_x, _y), 2n),
          _hyphenMinus_2(_plusSign_2(_x, _y), 1n),
        ),
        2n,
      ),
      _y,
    );
  },
], [
  ["antidiagonalUnrank"],
  ["k"],
  "eyA6ayB8CgkJKGsgLSAxTCkuYW50aWRpYWdvbmFsVW5yYW5rWmVyb0luZGV4ZWQgKyAxTAoJfQ==",
  function (_k) {
    return _plusSign_2(
      _antidiagonalUnrankZeroIndexed_1(_hyphenMinus_2(_k, 1n)),
      1n,
    );
  },
], [
  ["antidiagonalUnrankZeroIndexed"],
  ["k"],
  "eyA6ayB8CgkJbGV0IHMgPSAoKCg4TCAqIGsgKyAxTCkuc3FydCAtIDFMKSAvLyAyTCk7CgkJbGV0IHQgPSAocyAqIChzICsgMUwpKSAvLyAyTDsKCQlsZXQgciA9IGsgLSB0OwoJCWxldCBjID0gcyAtIHI7CgkJW3IsIGNdCgl9",
  function (_k) {
    let _s = _solidusSolidus_2(
      _hyphenMinus_2(_sqrt_1(_plusSign_2(_asterisk_2(8n, _k), 1n)), 1n),
      2n,
    );
    let _t = _solidusSolidus_2(_asterisk_2(_s, _plusSign_2(_s, 1n)), 2n);
    let _r = _hyphenMinus_2(_k, _t);
    let _c = _hyphenMinus_2(_s, _r);
    return [_r, _c];
  },
], [
  ["identityMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYsIHNlbGZdLmlkZW50aXR5TWF0cml4Cgl9",
  function (_self) {
    return _identityMatrix_1([_self, _self]);
  },
], [
  ["vedicSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGwgPSAxTC50byhzZWxmKTsKCQl7IDppIDpqIHwKCQkJKGkgKiBqKS5wb3NpdGl2ZVJlc2lkdWUoc2VsZikKCQl9LnRhYmxlKGwsIGwpCgl9",
  function (_self) {
    let _l = _to_2(1n, _self);
    return _table_3(
      function (_i, _j) {
        return _positiveResidue_2(_asterisk_2(_i, _j), _self);
      },
      _l,
      _l,
    );
  },
], [
  ["zeroMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYgc2VsZl0uemVyb01hdHJpeAoJfQ==",
  function (_self) {
    return _zeroMatrix_1([_self, _self]);
  },
]]);
_declareMethodList_3(["List"], "Matrix", [[
  ["antidiagonalRank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6eCB8CgkJCWxldCBbciwgY10gPSB4OwoJCQlhbnRpZGlhZ29uYWxSYW5rKHIsIGMpCgkJfQoJfQ==",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_x) {
      let __SplVar31 = _assertIsOfSize_2(_x, 2n);
      let _r = _at_2(__SplVar31, 1n);
      let _c = _at_2(__SplVar31, 2n);
      return _antidiagonalRank_2(_r, _c);
    });
  },
]]);
_declareMethodList_3(["Integer"], "Matrix", [[
  ["antidiagonalIndices"],
  ["k"],
  "eyA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWsuYW50aWRpYWdvbmFsSW5kaWNlc0RvIHsgOmkgOmogfAoJCQlhbnN3ZXIuYWRkIShbaSwgal0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_k) {
    let _answer = [];
    _antidiagonalIndicesDo_2(_k, function (_i, _j) {
      return _addInPlace_2(_answer, [_i, _j]);
    });
    return _answer;
  },
], [
  ["antidiagonalIndicesDo"],
  ["k", "aFunction/2"],
  "eyA6ayA6YUZ1bmN0aW9uLzIgfAoJCWxldCBtID0gMUw7CgkJbGV0IG4gPSAxTDsKCQl7CgkJCWsgPiAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJYUZ1bmN0aW9uKG0sIG4pOwoJCQlrIDo9IGsgLSAxTDsKCQkJKG4gPSAxKS5pZiB7CgkJCQluIDo9IG0gKyAxTDsKCQkJCW0gOj0gMUwKCQkJfSB7CgkJCQltIDo9IG0gKyAxTDsKCQkJCW4gOj0gbiAtIDFMCgkJCX0KCQl9Cgl9",
  function (_k, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _k, _aFunction_2",
    );

    let _m = 1n;
    let _n = 1n;
    return _whileTrue_2(function () {
      return _greaterThanSign_2(_k, 0n);
    }, function () {
      _aFunction_2(_m, _n);
      _k = _hyphenMinus_2(_k, 1n);
      return _if_3(_equalsSign_2(_n, 1n), function () {
        _n = _plusSign_2(_m, 1n);
        return _m = 1n;
      }, function () {
        _m = _plusSign_2(_m, 1n);
        return _n = _hyphenMinus_2(_n, 1n);
      });
    });
  },
], [
  ["aztecDiamondMatrix"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSAyICogbjsKCQkxOm0uY29sbGVjdCB7IDpyIHwKCQkJMTptLmNvbGxlY3QgeyA6YyB8CgkJCQkoKHIgLSBuIC0gMC41KS5hYnMgKyAoYyAtIG4gLSAwLjUpLmFicyA8PSBuKS5ib29sZQoJCQl9CgkJfQoJfQ==",
  function (_n) {
    let _m = _asterisk_2(2n, _n);
    return _collect_2(_Range_2(1n, _m), function (_r) {
      return _collect_2(_Range_2(1n, _m), function (_c) {
        return _boole_1(
          _lessThanSignEqualsSign_2(
            _plusSign_2(
              _abs_1(_hyphenMinus_2(_hyphenMinus_2(_r, _n), 0.5)),
              _abs_1(_hyphenMinus_2(_hyphenMinus_2(_c, _n), 0.5)),
            ),
            _n,
          ),
        );
      });
    });
  },
], [
  ["boxMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLmNlaWxpbmc7CgkJbGV0IG4gPSByICogMiArIDE7CgkJeyA6aSA6aiB8IDEgfS50YWJsZSgxLnRvKG4pLCAxLnRvKG4pKQoJfQ==",
  function (_self) {
    let _r = _ceiling_1(_self);
    let _n = _plusSign_2(_asterisk_2(_r, 2n), 1n);
    return _table_3(
      function (_i, _j) {
        return 1n;
      },
      _to_2(1n, _n),
      _to_2(1n, _n),
    );
  },
], [
  ["cartesianIndexToDiagonalIndex"],
  ["i", "j"],
  "eyA6aSA6aiB8CgkJbGV0IGEgPSBpLnRyaWFuZ3VsYXJOdW1iZXI7CgkJbGV0IGIgPSBSYW5nZShpLCBpICsgaiAtIDJMLCAxTCk7CgkJYSArIGIuc3VtCgl9",
  function (_i, _j) {
    let _a = _triangularNumber_1(_i);
    let _b = _Range_3(_i, _hyphenMinus_2(_plusSign_2(_i, _j), 2n), 1n);
    return _plusSign_2(_a, _sum_1(_b));
  },
], [
  ["crossMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLmNlaWxpbmc7CgkJbGV0IG4gPSByICogMiArIDE7CgkJbGV0IGMgPSBbciwgcl07CgkJeyA6aSA6aiB8CgkJCShbaSAtIDEsIGogLSAxXS5lZGl0RGlzdGFuY2UoYykgPD0gMSkuYm9vbGUKCQl9LnRhYmxlKDEudG8obiksIDEudG8obikpCgl9",
  function (_self) {
    let _r = _ceiling_1(_self);
    let _n = _plusSign_2(_asterisk_2(_r, 2n), 1n);
    let _c = [_r, _r];
    return _table_3(
      function (_i, _j) {
        return _boole_1(
          _lessThanSignEqualsSign_2(
            _editDistance_2(
              [_hyphenMinus_2(_i, 1n), _hyphenMinus_2(_j, 1n)],
              _c,
            ),
            1n,
          ),
        );
      },
      _to_2(1n, _n),
      _to_2(1n, _n),
    );
  },
], [
  ["diagonalIndexToCartesianIndex"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSAwLjUgKyAoMi4wICogbikuc3FydDsKCQlsZXQgYiA9IDEuNSArICgyLjAgKiBuKS5zcXJ0OwoJCWxldCBpID0gbiAtIGJpbm9taWFsKGEuZmxvb3IuTCwgMkwpOwoJCWxldCBqID0gYmlub21pYWwoYi5mbG9vci5MLCAyTCkgLSBuICsgMUw7CgkJW2ksIGpdCgl9",
  function (_n) {
    let _a = _plusSign_2(0.5, _sqrt_1(_asterisk_2(2.0, _n)));
    let _b = _plusSign_2(1.5, _sqrt_1(_asterisk_2(2.0, _n)));
    let _i = _hyphenMinus_2(_n, _binomial_2(_L_1(_floor_1(_a)), 2n));
    let _j = _plusSign_2(
      _hyphenMinus_2(_binomial_2(_L_1(_floor_1(_b)), 2n), _n),
      1n,
    );
    return [_i, _j];
  },
], [
  ["diamondMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLmNlaWxpbmc7CgkJbGV0IG4gPSByICogMiArIDE7CgkJbGV0IGMgPSBbciwgcl07CgkJbGV0IGwgPSAoc2VsZiArIDAuNSkuYWJzOwoJCXsgOmkgOmogfAoJCQkoW2kgLSAxLCBqIC0gMV0ubWFuaGF0dGFuRGlzdGFuY2UoYykgPD0gbCkuYm9vbGUKCQl9LnRhYmxlKDEudG8obiksIDEudG8obikpCgl9",
  function (_self) {
    let _r = _ceiling_1(_self);
    let _n = _plusSign_2(_asterisk_2(_r, 2n), 1n);
    let _c = [_r, _r];
    let _l = _abs_1(_plusSign_2(_self, 0.5));
    return _table_3(
      function (_i, _j) {
        return _boole_1(
          _lessThanSignEqualsSign_2(
            _manhattanDistance_2([
              _hyphenMinus_2(_i, 1n),
              _hyphenMinus_2(_j, 1n),
            ], _c),
            _l,
          ),
        );
      },
      _to_2(1n, _n),
      _to_2(1n, _n),
    );
  },
], [
  ["diskMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLmNlaWxpbmc7CgkJbGV0IG4gPSByICogMiArIDE7CgkJbGV0IGMgPSBbciwgcl07CgkJbGV0IGwgPSAoc2VsZiArIDAuNSkuYWJzOwoJCXsgOmkgOmogfAoJCQkoW2kgLSAxLCBqIC0gMV0uZXVjbGlkZWFuRGlzdGFuY2UoYykgPD0gbCkuYm9vbGUKCQl9LnRhYmxlKDEudG8obiksIDEudG8obikpCgl9",
  function (_self) {
    let _r = _ceiling_1(_self);
    let _n = _plusSign_2(_asterisk_2(_r, 2n), 1n);
    let _c = [_r, _r];
    let _l = _abs_1(_plusSign_2(_self, 0.5));
    return _table_3(
      function (_i, _j) {
        return _boole_1(
          _lessThanSignEqualsSign_2(
            _euclideanDistance_2([
              _hyphenMinus_2(_i, 1n),
              _hyphenMinus_2(_j, 1n),
            ], _c),
            _l,
          ),
        );
      },
      _to_2(1n, _n),
      _to_2(1n, _n),
    );
  },
], [
  ["evoluteSpiralMatrix"],
  ["n"],
  "eyA6biB8CgkJWzFMIC4uIG4gXiAyTF0ucGVybXV0ZSgKCQkJWwoJCQkJW24gXiAyTCArIDFMXSAvLyAyLAoJCQkJeyA6aiA6aSB8CgkJCQkJbGV0IGsgPSAoLTFMIF4gaikgKiBpOwoJCQkJCUxpc3QoaiwgaykKCQkJCX0udGFibGUoMUwudG8obiksIFstMUwsIG5dKQoJCQldLmZsYXR0ZW4udGFrZShuIF4gMkwpLmFjY3VtdWxhdGUKCQkpLnBhcnRpdGlvbihuKQoJfQ==",
  function (_n) {
    return _partition_2(
      _permute_2(
        _listRange_2(1n, _circumflexAccent_2(_n, 2n)),
        _accumulate_1(
          _take_2(
            _flatten_1([
              _solidusSolidus_2(
                [_plusSign_2(_circumflexAccent_2(_n, 2n), 1n)],
                2n,
              ),
              _table_3(
                function (_j, _i) {
                  let _k = _asterisk_2(_circumflexAccent_2(-1n, _j), _i);
                  return _List_2(_j, _k);
                },
                _to_2(1n, _n),
                [-1n, _n],
              ),
            ]),
            _circumflexAccent_2(_n, 2n),
          ),
        ),
      ),
      _n,
    );
  },
], [
  ["gaussianMatrix"],
  ["r", "sigma"],
  "eyA6ciA6c2lnbWEgfAoJCVtyIHJdLmdhdXNzaWFuTWF0cml4KFtzaWdtYSBzaWdtYV0pCgl9",
  function (_r, _sigma) {
    return _gaussianMatrix_2([_r, _r], [_sigma, _sigma]);
  },
], [
  ["gaussianMatrix"],
  ["r"],
  "eyA6ciB8CgkJci5nYXVzc2lhbk1hdHJpeChyIC8gMikKCX0=",
  function (_r) {
    return _gaussianMatrix_2(_r, _solidus_2(_r, 2n));
  },
], [
  ["gaussianVector"],
  ["r", "sigma"],
  "eyA6ciA6c2lnbWEgfAoJCWxldCBrID0gKC0wLjUgKiBbci4tIC4uICByXS5zcXVhcmUgLyBzaWdtYS5zcXVhcmUpLmV4cDsKCQlrIC8gay5zdW0KCX0=",
  function (_r, _sigma) {
    let _k = _exp_1(
      _solidus_2(
        _asterisk_2(-0.5, _square_1(_listRange_2(_hyphenMinus_1(_r), _r))),
        _square_1(_sigma),
      ),
    );
    return _solidus_2(_k, _sum_1(_k));
  },
], [
  ["gilbertSquareDigrams"],
  ["k"],
  "eyA6ayB8CgkJWzEgLi4ga10udHVwbGVzKDIpLnNlbGVjdChpc0R1cGxpY2F0ZUZyZWUvMSkKCX0=",
  function (_k) {
    return _select_2(_tuples_2(_listRange_2(1n, _k), 2n), _isDuplicateFree_1);
  },
], [
  ["magicHexagon"],
  ["n"],
  "eyA6biB8CgkJbi5jYXNlT2YoCgkJCVsKCQkJCTEgLT4geyBbMV0gfSwKCQkJCTMgLT4gewoJCQkJCVsKCQkJCQkJMCAgMCAgMyAxNyAxODsKCQkJCQkJMCAxOSAgNyAgMSAxMTsKCQkJCQkJMTYgIDIgIDUgIDYgIDk7CgkJCQkJCTEyICA0ICA4IDE0ICAwOwoJCQkJCQkxMCAxMyAxNSAgMCAgMAoJCQkJCV0KCQkJCX0KCQkJXQoJCSkgewoJCQluLmVycm9yKCdtYWdpY0hleGFnb24nKQoJCX0KCX0=",
  function (_n) {
    return _caseOf_3(_n, [
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return [1n];
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return [
          [0n, 0n, 3n, 17n, 18n],
          [0n, 19n, 7n, 1n, 11n],
          [16n, 2n, 5n, 6n, 9n],
          [12n, 4n, 8n, 14n, 0n],
          [10n, 13n, 15n, 0n, 0n],
        ];
      }),
    ], function () {
      return _error_2(_n, "magicHexagon");
    });
  },
], [
  ["magicSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAzKS5pZiB7CgkJCXNlbGYuZXJyb3IgKCdtYWdpY1NxdWFyZTogbiA8IDMnKQoJCX0gewoJCQlsZXQgbiA9IHNlbGY7CgkJCWxldCBzeW1tZXRyaWNTd2FwID0geyA6bSA6bCB8CgkJCQlsZXQgaSA9IGwudHVwbGVzKDIpOwoJCQkJbGV0IGsgPSBpLnNpemUgLy8gMjsKCQkJCWxldCBqID0gWwoJCQkJCWkudGFrZShrKSwKCQkJCQlpLnJldmVyc2UudGFrZShrKQoJCQkJXTsKCQkJCW0uc3dhcEFsbFdpdGghKGoudHJhbnNwb3NlKQoJCQl9OwoJCQlsZXQgY29sdW1uU3dhcHMgPSB7IDptIDppIDpqIDpjIHwKCQkJCWkud2l0aERvKGopIHsgOnAgOnEgfAoJCQkJCW0uc3dhcFBhdGhXaXRoIShbcCBjXSwgW3EgY10pCgkJCQl9CgkJCX07CgkJCVsKCQkJCXsgbiAlIDIgPSAxIH0gLT4gewoJCQkJCWxldCB6ID0gWzEgLi4gbiAqIG5dOwoJCQkJCWxldCBzaGlmdCA9ICh6IC0gMSAvIG4pLmZsb29yOwoJCQkJCWxldCBjID0gKHogLSBzaGlmdCArICgobiAtIDMpIC8gMikpICUgbjsKCQkJCQlsZXQgciA9ICh6LnJldmVyc2UgKyAoMiAqIHNoaWZ0KSkgJSBuOwoJCQkJCWxldCBtID0gKGMgKiBuICsgciArIDEpLm9yZGVyaW5nOwoJCQkJCW0ucmVzaGFwZShbbiBuXSkudHJhbnNwb3NlCgkJCQl9LAoJCQkJeyBuICUgNCA9IDAgfSAtPiB7CgkJCQkJbGV0IHogPSBbMSAuLiBuICogbl07CgkJCQkJbGV0IG0gPSB6LnJlc2hhcGUoW24gbl0pOwoJCQkJCW0uc3ltbWV0cmljU3dhcChbMSwgNSAuLiBuXSArKyBbNCwgOCAgLi4gbl0pOwoJCQkJCW0uc3ltbWV0cmljU3dhcChbMiwgNiAuLiBuXSArKyBbMywgNyAgLi4gbl0pOwoJCQkJCW0KCQkJCX0sCgkJCQl7IG4gJSA0ID0gMiB9IC0+IHsKCQkJCQlsZXQgbCA9IG4gLy8gMjsgLyogbSAqLwoJCQkJCWxldCB6ID0gbC5tYWdpY1NxdWFyZTsKCQkJCQlsZXQgbSA9IFtbeiwgeiArICgyICogbCAqIGwpXSwgW3ogKyAoMyAqIGwgKiBsKSwgeiArIChsICogbCldXS5hcnJheUZsYXR0ZW47CgkJCQkJbGV0IGsgPSAobCAtIDEpIC8vIDI7CgkJCQkJbGV0IGkgPSBbMSAuLiBrXSArKyBbayArIDIgLi4gbF07CgkJCQkJKGsgPiAxKS5pZlRydWUgewoJCQkJCQlsZXQgcCA9IFsxIC4uIGxdOwoJCQkJCQlsZXQgcSA9IFsyIC4uIGtdICsrIFtuIC0gayArIDIgLi4gbl07CgkJCQkJCW0ucmVwbGFjZVN1YmFycmF5KFtwICsrIChwICsgbCksIHFdLCBtLnN1Ym1hdHJpeCgocCArIGwpICsrIHAsIHEpKQoJCQkJCX07CgkJCQkJbS5jb2x1bW5Td2FwcyhpLCBpICsgbCwgMSk7CgkJCQkJbS5jb2x1bW5Td2FwcyhbayArIDFdLCBbayArIDEgKyBsXSwgayArIDEpOwoJCQkJCW0KCQkJCX0KCQkJXS53aGljaAoJCX0KCX0=",
  function (_self) {
    return _if_3(_lessThanSign_2(_self, 3n), function () {
      return _error_2(_self, "magicSquare: n < 3");
    }, function () {
      let _n = _self;
      let _symmetricSwap_2 = function (_m, _l) {
        let _i = _tuples_2(_l, 2n);
        let _k = _solidusSolidus_2(_size_1(_i), 2n);
        let _j = [_take_2(_i, _k), _take_2(_reverse_1(_i), _k)];
        return _swapAllWithInPlace_2(_m, _transpose_1(_j));
      };
      sl.splArityCheck(
        _symmetricSwap_2,
        2,
        "Initializer: _symmetricSwap_2",
      );
      let _columnSwaps_4 = function (_m, _i, _j, _c) {
        return _withDo_3(_i, _j, function (_p, _q) {
          return _swapPathWithInPlace_3(_m, [_p, _c], [_q, _c]);
        });
      };
      sl.splArityCheck(
        _columnSwaps_4,
        4,
        "Initializer: _columnSwaps_4",
      );
      return _which_1([
        _hyphenMinusGreaterThanSign_2(function () {
          return _equalsSign_2(_percentSign_2(_n, 2n), 1n);
        }, function () {
          let _z = _listRange_2(1n, _asterisk_2(_n, _n));
          let _shift = _floor_1(_solidus_2(_hyphenMinus_2(_z, 1n), _n));
          let _c = _percentSign_2(
            _plusSign_2(
              _hyphenMinus_2(_z, _shift),
              _solidus_2(_hyphenMinus_2(_n, 3n), 2n),
            ),
            _n,
          );
          let _r = _percentSign_2(
            _plusSign_2(_reverse_1(_z), _asterisk_2(2n, _shift)),
            _n,
          );
          let _m = _ordering_1(
            _plusSign_2(_plusSign_2(_asterisk_2(_c, _n), _r), 1n),
          );
          return _transpose_1(_reshape_2(_m, [_n, _n]));
        }),
        _hyphenMinusGreaterThanSign_2(function () {
          return _equalsSign_2(_percentSign_2(_n, 4n), 0n);
        }, function () {
          let _z = _listRange_2(1n, _asterisk_2(_n, _n));
          let _m = _reshape_2(_z, [_n, _n]);
          _symmetricSwap_2(
            _m,
            _plusSignPlusSign_2(
              _listThenTo_3(1n, 5n, _n),
              _listThenTo_3(4n, 8n, _n),
            ),
          );
          _symmetricSwap_2(
            _m,
            _plusSignPlusSign_2(
              _listThenTo_3(2n, 6n, _n),
              _listThenTo_3(3n, 7n, _n),
            ),
          );
          return _m;
        }),
        _hyphenMinusGreaterThanSign_2(function () {
          return _equalsSign_2(_percentSign_2(_n, 4n), 2n);
        }, function () {
          let _l = _solidusSolidus_2(_n, 2n);
          let _z = _magicSquare_1(_l);
          let _m = _arrayFlatten_1([[
            _z,
            _plusSign_2(_z, _asterisk_2(_asterisk_2(2n, _l), _l)),
          ], [
            _plusSign_2(_z, _asterisk_2(_asterisk_2(3n, _l), _l)),
            _plusSign_2(_z, _asterisk_2(_l, _l)),
          ]]);
          let _k = _solidusSolidus_2(_hyphenMinus_2(_l, 1n), 2n);
          let _i = _plusSignPlusSign_2(
            _listRange_2(1n, _k),
            _listRange_2(_plusSign_2(_k, 2n), _l),
          );
          _ifTrue_2(_greaterThanSign_2(_k, 1n), function () {
            let _p = _listRange_2(1n, _l);
            let _q = _plusSignPlusSign_2(
              _listRange_2(2n, _k),
              _listRange_2(_plusSign_2(_hyphenMinus_2(_n, _k), 2n), _n),
            );
            return _replaceSubarray_3(
              _m,
              [_plusSignPlusSign_2(_p, _plusSign_2(_p, _l)), _q],
              _submatrix_3(
                _m,
                _plusSignPlusSign_2(_plusSign_2(_p, _l), _p),
                _q,
              ),
            );
          });
          _columnSwaps_4(_m, _i, _plusSign_2(_i, _l), 1n);
          _columnSwaps_4(_m, [_plusSign_2(_k, 1n)], [
            _plusSign_2(_plusSign_2(_k, 1n), _l),
          ], _plusSign_2(_k, 1n));
          return _m;
        }),
      ]);
    });
  },
], [
  ["spiralMatrix"],
  ["n"],
  "eyA6biB8CgkJbGV0IFtkeCwgZHldID0gWzEsIDBdOwoJCWxldCBbeCwgeV0gPSBbMSwgMV07CgkJbGV0IGFuc3dlciA9IHsgTGlzdChuLCBuaWwpIH0gISBuOwoJCTEudG9EbyhuIF4gMikgeyA6aSB8CgkJCWxldCBbbngsIG55XSA9IFt4ICsgZHgsIHkgKyBkeV07CgkJCWFuc3dlclt4XVt5XSA6PSBpOwoJCQlbCgkJCQl7IDEgPD0gbnggfSwKCQkJCXsgbnggPD0gbiB9LAoJCQkJeyAxIDw9IG55IH0sCgkJCQl7IG55IDw9IG4gfSwKCQkJCXsgYW5zd2VyW254XVtueV0gPSBuaWwgfQoJCQldLiYuaWYgewoJCQkJW3gsIHldIDo9IFtueCwgbnldCgkJCX0gewoJCQkJW2R4LCBkeV0gOj0gW2R5Li0sIGR4XTsKCQkJCVt4LCB5XSA6PSBbeCArIGR4LCB5ICsgZHldCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_n) {
    let __SplVar32 = _assertIsOfSize_2([1n, 0n], 2n);
    let _dx = _at_2(__SplVar32, 1n);
    let _dy = _at_2(__SplVar32, 2n);
    let __SplVar33 = _assertIsOfSize_2([1n, 1n], 2n);
    let _x = _at_2(__SplVar33, 1n);
    let _y = _at_2(__SplVar33, 2n);
    let _answer = _exclamationMark_2(function () {
      return _List_2(_n, null);
    }, _n);
    _toDo_3(1n, _circumflexAccent_2(_n, 2n), function (_i) {
      let __SplVar34 = _assertIsOfSize_2([
        _plusSign_2(_x, _dx),
        _plusSign_2(_y, _dy),
      ], 2n);
      let _nx = _at_2(__SplVar34, 1n);
      let _ny = _at_2(__SplVar34, 2n);
      _putInPlace_3(_at_2(_answer, _x), _y, _i);
      return _if_3(
        _ampersand_1([function () {
          return _lessThanSignEqualsSign_2(1n, _nx);
        }, function () {
          return _lessThanSignEqualsSign_2(_nx, _n);
        }, function () {
          return _lessThanSignEqualsSign_2(1n, _ny);
        }, function () {
          return _lessThanSignEqualsSign_2(_ny, _n);
        }, function () {
          return _equalsSign_2(_at_2(_at_2(_answer, _nx), _ny), null);
        }]),
        function () {
          return _nullaryApply_1(function () {
            let __SplVar35 = [_nx, _ny];
            _x = _at_2(__SplVar35, 1n);
            return _y = _at_2(__SplVar35, 2n);
          });
        },
        function () {
          _nullaryApply_1(function () {
            let __SplVar36 = [_hyphenMinus_1(_dy), _dx];
            _dx = _at_2(__SplVar36, 1n);
            return _dy = _at_2(__SplVar36, 2n);
          });
          return _nullaryApply_1(function () {
            let __SplVar37 = [_plusSign_2(_x, _dx), _plusSign_2(_y, _dy)];
            _x = _at_2(__SplVar37, 1n);
            return _y = _at_2(__SplVar37, 2n);
          });
        },
      );
    });
    return _answer;
  },
]]);
_declareMethodList_3(["Map"], "Matrix", [[
  ["binaryMatrix"],
  ["onesMap", "shape"],
  "eyA6b25lc01hcCA6c2hhcGUgfAoJCWxldCBbbSwgbl0gPSBzaGFwZTsKCQlsZXQgYW5zd2VyID0gc2hhcGUuemVyb01hdHJpeDsKCQlvbmVzTWFwLmtleXNEbyB7IDppIHwKCQkJb25lc01hcFtpXS5kbyB7IDpqIHwKCQkJCWFuc3dlcltpXVtqXSA6PSAxCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_onesMap, _shape) {
    let __SplVar38 = _assertIsOfSize_2(_shape, 2n);
    let _m = _at_2(__SplVar38, 1n);
    let _n = _at_2(__SplVar38, 2n);
    let _answer = _zeroMatrix_1(_shape);
    _keysDo_2(_onesMap, function (_i) {
      return _do_2(_at_2(_onesMap, _i), function (_j) {
        return _putInPlace_3(_at_2(_answer, _i), _j, 1n);
      });
    });
    return _answer;
  },
]]);
_declareMethodList_3(["List"], "Matrix", [[
  ["bakTangWiesenfeldModel"],
  ["p", "i", "monitor/2"],
  "eyA6cCA6aSA6bW9uaXRvci8yIHwKCQlsZXQgc2hhcGUgPSBwLnNoYXBlOwoJCWxldCBuID0gMi52b25OZXVtYW5uTmVpZ2hib3Job29kKDEpOwoJCWxldCBmID0geyA6eCA6eSB8CgkJCW1vbml0b3IoeCwgeSk7CgkJCShwW3hdW3ldID49IDQpLmlmVHJ1ZSB7CgkJCQlwW3hdW3ldIDo9IHBbeF1beV0gLSA0OwoJCQkJc2hhcGUubWF0cml4TmVpZ2hib3Vyc0RvKAoJCQkJCW4sCgkJCQkJW3ggeV0KCQkJCSkgeyA6aSA6aiB8CgkJCQkJcFtpXVtqXSA6PSBwW2ldW2pdICsgMTsKCQkJCQkocFtpXVtqXSA+PSA0KS5pZlRydWUgewoJCQkJCQlmKGksIGopCgkJCQkJfQoJCQkJfTsKCQkJCWYoeCwgeSkKCQkJfQoJCX07CgkJZihpWzFdLCBpWzJdKQoJfQ==",
  function (_p, _i, _monitor_2) {
    sl.splArityCheck(
      _monitor_2,
      2,
      "Function definition: _p, _i, _monitor_2",
    );

    let _shape = _shape_1(_p);
    let _n = _vonNeumannNeighborhood_2(2n, 1n);
    let _f_2 = function (_x, _y) {
      _monitor_2(_x, _y);
      return _ifTrue_2(
        _greaterThanSignEqualsSign_2(_at_2(_at_2(_p, _x), _y), 4n),
        function () {
          _putInPlace_3(
            _at_2(_p, _x),
            _y,
            _hyphenMinus_2(_at_2(_at_2(_p, _x), _y), 4n),
          );
          _matrixNeighboursDo_4(_shape, _n, [_x, _y], function (_i, _j) {
            _putInPlace_3(
              _at_2(_p, _i),
              _j,
              _plusSign_2(_at_2(_at_2(_p, _i), _j), 1n),
            );
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_at_2(_at_2(_p, _i), _j), 4n),
              function () {
                return _f_2(_i, _j);
              },
            );
          });
          return _f_2(_x, _y);
        },
      );
    };
    sl.splArityCheck(
      _f_2,
      2,
      "Initializer: _f_2",
    );
    return _f_2(_at_2(_i, 1n), _at_2(_i, 2n));
  },
], [
  ["bakTangWiesenfeldModel"],
  ["p", "i"],
  "eyA6cCA6aSB8CgkJYmFrVGFuZ1dpZXNlbmZlbGRNb2RlbChwLCBpKSB7IDp4IDp5IHwgbmlsIH0KCX0=",
  function (_p, _i) {
    return _bakTangWiesenfeldModel_3(_p, _i, function (_x, _y) {
      return null;
    });
  },
]]);
