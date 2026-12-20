_declareMethodList_3(["List"], "FeatureDetection", [[
  ["contourDetect"],
  ["self", "delta"],
  "eyA6c2VsZiA6ZGVsdGEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxTC50b0RvKHNlbGYuc2l6ZSkgeyA6aSB8CgkJCWxldCBhID0gc2VsZi5hdFBpbihpIC0gMUwpOwoJCQlsZXQgYiA9IHNlbGYuYXQoaSk7CgkJCWxldCBjID0gc2VsZi5hdFBpbihpICsgMUwpOwoJCQkoCgkJCQkoYi5hYnMgPiBkZWx0YSkubm90IHwgewoJCQkJCWIgPiAwICYgewoJCQkJCQlhIDwgMCB8IHsKCQkJCQkJCWMgPCAwCgkJCQkJCX0KCQkJCQl9CgkJCQl9CgkJCSkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKFtpXSAtPiAxTCkKCQkJfQoJCX07CgkJU3BhcnNlQXJyYXkoYW5zd2VyLCBbc2VsZi5zaXplXSwgMEwpCgl9",
  function (_self, _delta) {
    let _answer = [];
    _toDo_3(1n, _size_1(_self), function (_i) {
      let _a = _atPin_2(_self, _hyphenMinus_2(_i, 1n));
      let _b = _at_2(_self, _i);
      let _c = _atPin_2(_self, _plusSign_2(_i, 1n));
      return _ifTrue_2(
        _verticalLine_2(
          _not_1(_greaterThanSign_2(_abs_1(_b), _delta)),
          function () {
            return _ampersand_2(_greaterThanSign_2(_b, 0n), function () {
              return _verticalLine_2(_lessThanSign_2(_a, 0n), function () {
                return _lessThanSign_2(_c, 0n);
              });
            });
          },
        ),
        function () {
          return _addInPlace_2(
            _answer,
            _hyphenMinusGreaterThanSign_2([_i], 1n),
          );
        },
      );
    });
    return _SparseArray_3(_answer, [_size_1(_self)], 0n);
  },
], [
  ["contourDetect"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250b3VyRGV0ZWN0KDApCgl9",
  function (_self) {
    return _contourDetect_2(_self, 0n);
  },
], [
  ["crossingDetect"],
  ["self", "delta"],
  "eyA6c2VsZiA6ZGVsdGEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgcCA9IHNlbGZbMV0uc2lnbjsKCQkyTC50b0RvKHNlbGYuc2l6ZSkgeyA6aSB8CgkJCWxldCBxID0gc2VsZltpXS5zaWduOwoJCQlxLmlzWmVyby5pZkZhbHNlIHsKCQkJCSgocCArIHEpLmFicyA+IGRlbHRhKS5pZkZhbHNlIHsKCQkJCQlhbnN3ZXIuYWRkIShbaV0gLT4gMUwpCgkJCQl9OwoJCQkJcCA6PSBxCgkJCX0KCQl9OwoJCVNwYXJzZUFycmF5KGFuc3dlciwgW3NlbGYuc2l6ZV0sIDBMKQoJfQ==",
  function (_self, _delta) {
    let _answer = [];
    let _p = _sign_1(_at_2(_self, 1n));
    _toDo_3(2n, _size_1(_self), function (_i) {
      let _q = _sign_1(_at_2(_self, _i));
      return _ifFalse_2(_isZero_1(_q), function () {
        _ifFalse_2(
          _greaterThanSign_2(_abs_1(_plusSign_2(_p, _q)), _delta),
          function () {
            return _addInPlace_2(
              _answer,
              _hyphenMinusGreaterThanSign_2([_i], 1n),
            );
          },
        );
        return _p = _q;
      });
    });
    return _SparseArray_3(_answer, [_size_1(_self)], 0n);
  },
], [
  ["crossingDetect"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jcm9zc2luZ0RldGVjdCgwKQoJfQ==",
  function (_self) {
    return _crossingDetect_2(_self, 0n);
  },
], [
  ["findPeaks"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnBlYWtEZXRlY3Q7CgkJbGV0IHogPSAwOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxLnRvKHNlbGYuc2l6ZSkuY29sbGVjdCB7IDppIHwKCQkJbGV0IHEgPSBwW2ldOwoJCQkocSA9IDEgJiB7IHogPSAwIH0pLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShbaSwgc2VsZltpXV0pCgkJCX07CgkJCXogOj0gcQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _p = _peakDetect_1(_self);
    let _z = 0n;
    let _answer = [];
    _collect_2(_to_2(1n, _size_1(_self)), function (_i) {
      let _q = _at_2(_p, _i);
      _ifTrue_2(
        _ampersand_2(_equalsSign_2(_q, 1n), function () {
          return _equalsSign_2(_z, 0n);
        }),
        function () {
          return _addInPlace_2(_answer, [_i, _at_2(_self, _i)]);
        },
      );
      return _z = _q;
    });
    return _answer;
  },
], [
  ["isLocalMinimaBy"],
  ["self", "i", "delta", "aFunction/2"],
  "eyA6c2VsZiA6aSA6ZGVsdGEgOmFGdW5jdGlvbi8yIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQlsZXQgeSA9IHNlbGZbaV07CgkJbGV0IHkwID0geTsKCQlsZXQgeTEgPSB5OwoJCWxldCBqID0gaSAtIDE7CgkJbGV0IGsgPSBpICsgMTsKCQl7CgkJCWogPj0gMSAmIHsgKHkwIC0geSkuYWJzIDw9IGRlbHRhIH0KCQl9LndoaWxlVHJ1ZSB7CgkJCXkwIDo9IHNlbGZbal07CgkJCWogOj0gaiAtIDEKCQl9OwoJCXsKCQkJayA8PSBuICYgeyAoeTEgLSB5KS5hYnMgPD0gZGVsdGEgfQoJCX0ud2hpbGVUcnVlIHsKCQkJeTEgOj0gc2VsZltrXTsKCQkJayA6PSBrICsgMQoJCX07CgkJYUZ1bmN0aW9uKHksIHkwKSAmIHsgYUZ1bmN0aW9uKHksIHkxKSB9Cgl9",
  function (_self, _i, _delta, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _i, _delta, _aFunction_2",
    );

    let _n = _size_1(_self);
    let _y = _at_2(_self, _i);
    let _y0 = _y;
    let _y1 = _y;
    let _j = _hyphenMinus_2(_i, 1n);
    let _k = _plusSign_2(_i, 1n);
    _whileTrue_2(function () {
      return _ampersand_2(_greaterThanSignEqualsSign_2(_j, 1n), function () {
        return _lessThanSignEqualsSign_2(
          _abs_1(_hyphenMinus_2(_y0, _y)),
          _delta,
        );
      });
    }, function () {
      _y0 = _at_2(_self, _j);
      return _j = _hyphenMinus_2(_j, 1n);
    });
    _whileTrue_2(function () {
      return _ampersand_2(_lessThanSignEqualsSign_2(_k, _n), function () {
        return _lessThanSignEqualsSign_2(
          _abs_1(_hyphenMinus_2(_y1, _y)),
          _delta,
        );
      });
    }, function () {
      _y1 = _at_2(_self, _k);
      return _k = _plusSign_2(_k, 1n);
    });
    return _ampersand_2(_aFunction_2(_y, _y0), function () {
      return _aFunction_2(_y, _y1);
    });
  },
], [
  ["isLocalMinimaBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCVNwYXJzZUFycmF5KAoJCQlzZWxmLmxvY2FsTWluaW1hQnlJbmRpY2VzKGFGdW5jdGlvbi8yKS5jb2xsZWN0IHsgOmkgfAoJCQkJW2ldIC0+IHRydWUKCQkJfSwKCQkJW3NlbGYuc2l6ZV0sCgkJCWZhbHNlCgkJKS5ub3JtYWxBcnJheQoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _normalArray_1(
      _SparseArray_3(
        _collect_2(_localMinimaByIndices_2(_self, _aFunction_2), function (_i) {
          return _hyphenMinusGreaterThanSign_2([_i], true);
        }),
        [_size_1(_self)],
        false,
      ),
    );
  },
], [
  ["maxDetect"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmLnNpemUpLmNvbGxlY3QgeyA6aSB8CgkJCXNlbGYuaXNMb2NhbE1pbmltYUJ5KGksIDAsIGlzR3JlYXRlck9yRXF1YWwvMikKCQl9LmJvb2xlCgl9",
  function (_self) {
    return _boole_1(_collect_2(_to_2(1n, _size_1(_self)), function (_i) {
      return _isLocalMinimaBy_4(_self, _i, 0n, _isGreaterOrEqual_2);
    }));
  },
], [
  ["minDetect"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmLnNpemUpLmNvbGxlY3QgeyA6aSB8CgkJCXNlbGYuaXNMb2NhbE1pbmltYUJ5KGksIDAsIGlzTGVzc09yRXF1YWwvMikKCQl9LmJvb2xlCgl9",
  function (_self) {
    return _boole_1(_collect_2(_to_2(1n, _size_1(_self)), function (_i) {
      return _isLocalMinimaBy_4(_self, _i, 0n, _isLessOrEqual_2);
    }));
  },
], [
  ["peakDetect"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXhEZXRlY3QKCX0=",
  function (_self) {
    return _maxDetect_1(_self);
  },
], [
  ["zeroCrossingCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi56ZXJvQ3Jvc3NpbmdEZXRlY3QuY291bnQoaWRlbnRpdHkvMSkKCX0=",
  function (_self) {
    return _count_2(_zeroCrossingDetect_1(_self), _identity_1);
  },
], [
  ["zeroCrossingDetect"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBmYWxzZSk7CgkJbGV0IHAgPSBzZWxmWzFdLnNpZ247CgkJMi50b0RvKHNlbGYuc2l6ZSkgeyA6aSB8CgkJCWxldCBxID0gc2VsZltpXS5zaWduOwoJCQlxLmlzWmVyby5pZkZhbHNlIHsKCQkJCShwICsgcSkuaXNaZXJvLmlmVHJ1ZSB7CgkJCQkJYW5zd2VyW2ldIDo9IHRydWUKCQkJCX07CgkJCQlwIDo9IHEKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = _List_2(_size_1(_self), false);
    let _p = _sign_1(_at_2(_self, 1n));
    _toDo_3(2n, _size_1(_self), function (_i) {
      let _q = _sign_1(_at_2(_self, _i));
      return _ifFalse_2(_isZero_1(_q), function () {
        _ifTrue_2(_isZero_1(_plusSign_2(_p, _q)), function () {
          return _putInPlace_3(_answer, _i, true);
        });
        return _p = _q;
      });
    });
    return _answer;
  },
], [
  ["zeroCrossingRate"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSAxIC8gKG4gLSAxKTsKCQlsZXQgYiA9IHNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJKGVhY2ggPj0gMCkuYm9vbGUKCQl9OwoJCWIuZGlmZmVyZW5jZXMuYWJzLnN1bSAqIG0KCX0=",
  function (_self) {
    let _n = _size_1(_self);
    let _m = _solidus_2(1n, _hyphenMinus_2(_n, 1n));
    let _b = _collect_2(_self, function (_each) {
      return _boole_1(_greaterThanSignEqualsSign_2(_each, 0n));
    });
    return _asterisk_2(_sum_1(_abs_1(_differences_1(_b))), _m);
  },
]]);
_declareMethodList_3(["List", "ListView"], "FeatureDetection", [[
  ["findRepeat"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkxLnRvRG8oayAtIDEpIHsgOmkgfAoJCQkJaS50byhrKS5hbGxTYXRpc2Z5IHsgOmogfAoJCQkJCWFGdW5jdGlvbihzZWxmW2pdLCBzZWxmW2oubW9kKGksIDEpXSkKCQkJCX0uaWZUcnVlIHsKCQkJCQlzZWxmLmNvcHlGcm9tVG8oMSwgaSkucmV0dXJuCgkJCQl9CgkJCX07CgkJCXNlbGYKCQl9Cgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _k = _size_1(_self);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(1n, _hyphenMinus_2(_k, 1n), function (_i) {
        return _ifTrue_2(
          _allSatisfy_2(_to_2(_i, _k), function (_j) {
            return _aFunction_2(
              _at_2(_self, _j),
              _at_2(_self, _mod_3(_j, _i, 1n)),
            );
          }),
          function () {
            return _return_1(_copyFromTo_3(_self, 1n, _i));
          },
        );
      });
      return _self;
    });
  },
], [
  ["findRepeat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maW5kUmVwZWF0KGlzRXF1YWwvMikKCX0=",
  function (_self) {
    return _findRepeat_2(_self, _isEqual_2);
  },
], [
  ["findTransientRepeat"],
  ["self", "n", "aFunction/2"],
  "eyA6c2VsZiA6biA6YUZ1bmN0aW9uLzIgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlsZXQgbSA9IGsgLSAobiAqIDIpICsgMTsKCQkJMS50b0RvKG0pIHsgOmkgfAoJCQkJbGV0IHBhcnQgPSBMaXN0VmlldyhzZWxmLCBpLCBrLCAxKTsKCQkJCWxldCByZXBlYXQgPSBwYXJ0LmZpbmRSZXBlYXQoYUZ1bmN0aW9uLzIpOwoJCQkJKAoJCQkJCXJlcGVhdCAhPT0gcGFydCAmIHsKCQkJCQkJKHJlcGVhdC5zaXplICogbikgPD0gKGsgLSBpICsgMSkKCQkJCQl9CgkJCQkpLmlmVHJ1ZSB7CgkJCQkJWwoJCQkJCQlzZWxmLmNvcHlGcm9tVG8oMSwgaSAtIDEpLAoJCQkJCQlyZXBlYXQuTGlzdAoJCQkJCV0ucmV0dXJuCgkJCQl9CgkJCX07CgkJCVtzZWxmLCBbXV0KCQl9Cgl9",
  function (_self, _n, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _n, _aFunction_2",
    );

    let _k = _size_1(_self);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _m = _plusSign_2(_hyphenMinus_2(_k, _asterisk_2(_n, 2n)), 1n);
      _toDo_3(1n, _m, function (_i) {
        let _part = _ListView_4(_self, _i, _k, 1n);
        let _repeat = _findRepeat_2(_part, _aFunction_2);
        return _ifTrue_2(
          _ampersand_2(
            _exclamationMarkEqualsSignEqualsSign_2(_repeat, _part),
            function () {
              return _lessThanSignEqualsSign_2(
                _asterisk_2(_size_1(_repeat), _n),
                _plusSign_2(_hyphenMinus_2(_k, _i), 1n),
              );
            },
          ),
          function () {
            return _return_1([
              _copyFromTo_3(_self, 1n, _hyphenMinus_2(_i, 1n)),
              _List_1(_repeat),
            ]);
          },
        );
      });
      return [_self, []];
    });
  },
], [
  ["findTransientRepeat"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5maW5kVHJhbnNpZW50UmVwZWF0KG4sIGlzRXF1YWwvMikKCX0=",
  function (_self, _n) {
    return _findTransientRepeat_3(_self, _n, _isEqual_2);
  },
]]);
_declareMethodList_3(["String"], "FeatureDetection", [[
  ["findRepeat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmZpbmRSZXBlYXQuc3RyaW5nSm9pbgoJfQ==",
  function (_self) {
    return _stringJoin_1(_findRepeat_1(_characters_1(_self)));
  },
], [
  ["findTransientRepeat"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jaGFyYWN0ZXJzLmZpbmRUcmFuc2llbnRSZXBlYXQobikuY29sbGVjdChzdHJpbmdKb2luLzEpCgl9",
  function (_self, _n) {
    return _collect_2(
      _findTransientRepeat_2(_characters_1(_self), _n),
      _stringJoin_1,
    );
  },
]]);
