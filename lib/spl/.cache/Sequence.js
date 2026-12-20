/*  Requires: Float Integer  */

_declareTrait_2("@Sequence", "Sequence");
_declareMethodList_3(["@Sequence"], "Sequence", [[
  ["plusSignPlusSignPlusSign"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYgKysuZWFjaCBhTGlzdAoJfQ==",
  function (_self, _aList) {
    return _binaryApply_3(_each_1(_plusSignPlusSign_2), _self, _aList);
  },
], [
  ["adaptToCollectionAndApply"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1NlcXVlbmNlLmlmIHsKCQkJYW5PYmplY3Qud2l0aENvbGxlY3Qoc2VsZiwgYUZ1bmN0aW9uLzIpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BTZXF1ZW5jZTogb25seSBzZXF1ZW5jZWFibGUgY29sbGVjdGlvbnMgbWF5IGJlIHByb2Nlc3NlZCBlbGVtZW50d2lzZScpCgkJfQoJfQ==",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _if_3(_isSequence_1(_anObject), function () {
      return _withCollect_3(_anObject, _self, _aFunction_2);
    }, function () {
      return _error_2(
        _self,
        "@Sequence: only sequenceable collections may be processed elementwise",
      );
    });
  },
], [
  ["adjacentPairs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hZGphY2VudFBhaXJzQ29sbGVjdCB7IDppIDpqIHwKCQkJc2VsZi5uZXdGcm9tKFtpLCBqXSkKCQl9Cgl9",
  function (_self) {
    return _adjacentPairsCollect_2(_self, function (_i, _j) {
      return _newFrom_2(_self, [_i, _j]);
    });
  },
], [
  ["adjacentPairsAllSatisfy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTFMLnRvKHNlbGYuc2l6ZSAtIDFMKS5hbGxTYXRpc2Z5IHsgOmkgfAoJCQlhRnVuY3Rpb24oc2VsZltpXSwgc2VsZltpICsgMUxdKQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_size_1(_self), 1n)),
      function (_i) {
        return _aFunction_2(
          _at_2(_self, _i),
          _at_2(_self, _plusSign_2(_i, 1n)),
        );
      },
    );
  },
], [
  ["adjacentPairsCollect"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldyhzZWxmLnNpemUgLSAxKTsKCQlsZXQgaW5kZXggPSAxOwoJCXNlbGYuYWRqYWNlbnRQYWlyc0RvIHsgOnAgOnEgfAoJCQlhbnN3ZXJbaW5kZXhdIDo9IGFGdW5jdGlvbihwLCBxKTsKCQkJaW5kZXggOj0gaW5kZXggKyAxCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _answer = _new_2(_self, _hyphenMinus_2(_size_1(_self), 1n));
    let _index = 1n;
    _adjacentPairsDo_2(_self, function (_p, _q) {
      _putInPlace_3(_answer, _index, _aFunction_2(_p, _q));
      return _index = _plusSign_2(_index, 1n);
    });
    return _answer;
  },
], [
  ["adjacentPairsDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTEudG9EbyhzZWxmLnNpemUgLSAxKSB7IDppIHwKCQkJYUZ1bmN0aW9uKHNlbGZbaV0sIHNlbGZbaSArIDFdKQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _toDo_3(1n, _hyphenMinus_2(_size_1(_self), 1n), function (_i) {
      return _aFunction_2(_at_2(_self, _i), _at_2(_self, _plusSign_2(_i, 1n)));
    });
  },
], [
  ["adjacentTriplesDo"],
  ["self", "aFunction/3"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzMgfAoJCTEudG9EbyhzZWxmLnNpemUgLSAyKSB7IDppIHwKCQkJYUZ1bmN0aW9uKHNlbGZbaV0sIHNlbGZbaSArIDFdLCBzZWxmW2kgKyAyXSkKCQl9Cgl9",
  function (_self, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aFunction_3",
    );

    return _toDo_3(1n, _hyphenMinus_2(_size_1(_self), 2n), function (_i) {
      return _aFunction_3(
        _at_2(_self, _i),
        _at_2(_self, _plusSign_2(_i, 1n)),
        _at_2(_self, _plusSign_2(_i, 2n)),
      );
    });
  },
], [
  ["after"],
  ["self", "target"],
  "eyA6c2VsZiA6dGFyZ2V0IHwKCQlzZWxmLmFmdGVySWZBYnNlbnQodGFyZ2V0KSB7CgkJCXNlbGYuZXJyb3JOb3RGb3VuZCh0YXJnZXQpCgkJfQoJfQ==",
  function (_self, _target) {
    return _afterIfAbsent_3(_self, _target, function () {
      return _errorNotFound_2(_self, _target);
    });
  },
], [
  ["afterIfAbsent"],
  ["self", "target", "exceptionFunction/0"],
  "eyA6c2VsZiA6dGFyZ2V0IDpleGNlcHRpb25GdW5jdGlvbi8wIHwKCQlsZXQgaW5kZXggPSBzZWxmLmluZGV4T2YodGFyZ2V0KTsKCQkoCgkJCWluZGV4ID0gMCB8IHsKCQkJCWluZGV4ID0gc2VsZi5zaXplCgkJCX0KCQkpLmlmIHsKCQkJZXhjZXB0aW9uRnVuY3Rpb24oKQoJCX0gewoJCQlzZWxmW2luZGV4ICsgMV0KCQl9Cgl9",
  function (_self, _target, _exceptionFunction_0) {
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _target, _exceptionFunction_0",
    );

    let _index = _indexOf_2(_self, _target);
    return _if_3(
      _verticalLine_2(_equalsSign_2(_index, 0n), function () {
        return _equalsSign_2(_index, _size_1(_self));
      }),
      function () {
        return _exceptionFunction_0();
      },
      function () {
        return _at_2(_self, _plusSign_2(_index, 1n));
      },
    );
  },
], [
  ["allButFirstAndLast"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRGaXJzdEFuZExhc3QoMSkKCX0=",
  function (_self) {
    return _allButFirstAndLast_2(_self, 1n);
  },
], [
  ["allButFirstAndLast"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3B5RnJvbVRvKDEgKyBuLCBzZWxmLnNpemUgLSBuKQoJfQ==",
  function (_self, _n) {
    return _copyFromTo_3(
      _self,
      _plusSign_2(1n, _n),
      _hyphenMinus_2(_size_1(_self), _n),
    );
  },
], [
  ["allButFirstDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCSgxICsgMSkudG9EbyhzZWxmLnNpemUpIHsgOmluZGV4IHwKCQkJYUZ1bmN0aW9uKHNlbGZbaW5kZXhdKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _toDo_3(_plusSign_2(1n, 1n), _size_1(_self), function (_index) {
      return _aFunction_1(_at_2(_self, _index));
    });
  },
], [
  ["allButLast"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRMYXN0KDEpCgl9",
  function (_self) {
    return _allButLast_2(_self, 1n);
  },
], [
  ["allButLast"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3B5RnJvbVRvKDEsIHNlbGYuc2l6ZSAtIG4pCgl9",
  function (_self, _n) {
    return _copyFromTo_3(_self, 1n, _hyphenMinus_2(_size_1(_self), _n));
  },
], [
  ["allButLastDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTEudG9EbyhzZWxmLnNpemUgLSAxKSB7IDppbmRleCB8CgkJCWFGdW5jdGlvbihzZWxmW2luZGV4XSkKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _toDo_3(1n, _hyphenMinus_2(_size_1(_self), 1n), function (_index) {
      return _aFunction_1(_at_2(_self, _index));
    });
  },
], [
  ["allNearestSmallerValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLnNpemU7CgkJbGV0IG4gPSBtICsgMTsKCQlsZXQgYSA9IExpc3QobiwgLUluZmluaXR5KTsKCQlsZXQgcCA9IExpc3QobiwgbmlsKTsKCQlsZXQgciA9IExpc3QobiwgbmlsKTsKCQkyLnRvRG8obikgeyA6aSB8CgkJCWxldCBqID0gaSAtIDE7CgkJCWFbaV0gOj0gc2VsZltqXTsKCQkJewoJCQkJYVtqXSA+PSBhW2ldCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWogOj0gcFtqXQoJCQl9OwoJCQlwW2ldIDo9IGo7CgkJCXJbaV0gOj0gYVtqXQoJCX07CgkJcC5yZW1vdmVGaXJzdCE7CgkJci5yZW1vdmVGaXJzdCE7CgkJWwoJCQlwLmNvbGxlY3QgeyA6eCB8ICh4ID0gMSkuaWYgeyBuaWwgfSB7IHggLSAxIH0gfSwKCQkJci5jb2xsZWN0IHsgOnggfCAoeCA9IC1JbmZpbml0eSkuaWYgeyBuaWwgfSB7IHggfSB9CgkJXQoJfQ==",
  function (_self) {
    let _m = _size_1(_self);
    let _n = _plusSign_2(_m, 1n);
    let _a = _List_2(_n, -Infinity);
    let _p = _List_2(_n, null);
    let _r = _List_2(_n, null);
    _toDo_3(2n, _n, function (_i) {
      let _j = _hyphenMinus_2(_i, 1n);
      _putInPlace_3(_a, _i, _at_2(_self, _j));
      _whileTrue_2(function () {
        return _greaterThanSignEqualsSign_2(_at_2(_a, _j), _at_2(_a, _i));
      }, function () {
        return _j = _at_2(_p, _j);
      });
      _putInPlace_3(_p, _i, _j);
      return _putInPlace_3(_r, _i, _at_2(_a, _j));
    });
    _removeFirstInPlace_1(_p);
    _removeFirstInPlace_1(_r);
    return [
      _collect_2(_p, function (_x) {
        return _if_3(_equalsSign_2(_x, 1n), function () {
          return null;
        }, function () {
          return _hyphenMinus_2(_x, 1n);
        });
      }),
      _collect_2(_r, function (_x) {
        return _if_3(_equalsSign_2(_x, -Infinity), function () {
          return null;
        }, function () {
          return _x;
        });
      }),
    ];
  },
], [
  ["alternatingSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNpZ24gPSAtMTsKCQlzZWxmLnN1bSB7IDp4IHwKCQkJc2lnbiA6PSBzaWduICogLTE7CgkJCXggKiBzaWduCgkJfQoJfQ==",
  function (_self) {
    let _sign = -1n;
    return _sum_2(_self, function (_x) {
      _sign = _asterisk_2(_sign, -1n);
      return _asterisk_2(_x, _sign);
    });
  },
], [
  ["asDigitsAtInDo"],
  ["self", "anInteger", "aCollection", "aFunction/1"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphQ29sbGVjdGlvbiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFDb2xsZWN0aW9uW2FuSW50ZWdlcl0gOj0gZWFjaDsKCQkJKGFuSW50ZWdlciA9IGFDb2xsZWN0aW9uLnNpemUpLmlmIHsKCQkJCWFGdW5jdGlvbihhQ29sbGVjdGlvbikKCQkJfSB7CgkJCQlzZWxmLmFzRGlnaXRzQXRJbkRvKGFuSW50ZWdlciArIDEsIGFDb2xsZWN0aW9uLCBhRnVuY3Rpb24vMSkKCQkJfQoJCX0KCX0=",
  function (_self, _anInteger, _aCollection, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _anInteger, _aCollection, _aFunction_1",
    );

    return _do_2(_self, function (_each) {
      _putInPlace_3(_aCollection, _anInteger, _each);
      return _if_3(
        _equalsSign_2(_anInteger, _size_1(_aCollection)),
        function () {
          return _aFunction_1(_aCollection);
        },
        function () {
          return _asDigitsAtInDo_4(
            _self,
            _plusSign_2(_anInteger, 1n),
            _aCollection,
            _aFunction_1,
          );
        },
      );
    });
  },
], [
  ["asDigitsToPowerDo"],
  ["self", "anInteger", "aFunction/1"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMSB8CgkJbGV0IGFDb2xsZWN0aW9uID0gTGlzdChhbkludGVnZXIsIG5pbCk7CgkJc2VsZi5hc0RpZ2l0c0F0SW5EbygxLCBhQ29sbGVjdGlvbiwgYUZ1bmN0aW9uLzEpCgl9",
  function (_self, _anInteger, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _anInteger, _aFunction_1",
    );

    let _aCollection = _List_2(_anInteger, null);
    return _asDigitsAtInDo_4(_self, 1n, _aCollection, _aFunction_1);
  },
], [
  ["assertShape"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNlbGYuYXNzZXJ0IHsKCQkJc2VsZi5zaGFwZSA9IHNoYXBlCgkJfQoJfQ==",
  function (_self, _shape) {
    return _assert_2(_self, function () {
      return _equalsSign_2(_shape_1(_self), _shape);
    });
  },
], [
  ["atAll", "selectIndices"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0QWxsVXNpbmcoaW5kZXhMaXN0LCBhdC8yKQoJfQ==",
  function (_self, _indexList) {
    return _atAllUsing_3(_self, _indexList, _at_2);
  },
], [
  ["atAllFold"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0QWxsVXNpbmcoaW5kZXhMaXN0LCBhdEZvbGQvMikKCX0=",
  function (_self, _indexList) {
    return _atAllUsing_3(_self, _indexList, _atFold_2);
  },
], [
  ["atAllPath"],
  ["self", "indicesMatrix"],
  "eyA6c2VsZiA6aW5kaWNlc01hdHJpeCB8CgkJbGV0IGsgPSBpbmRpY2VzTWF0cml4LnNpemU7CgkJKGsgPSAwKS5pZiB7CgkJCXNlbGYuZXJyb3IoJ2F0QWxsUGF0aDogbm8gaW5kaWNlcycpCgkJfSB7CgkJCWxldCBhID0gc2VsZi5hdEFsbChpbmRpY2VzTWF0cml4WzFdKTsKCQkJKGsgPSAxKS5pZiB7CgkJCQlhCgkJCX0gewoJCQkJYS5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCWVhY2guYXRBbGxQYXRoKGluZGljZXNNYXRyaXguYWxsQnV0Rmlyc3QpCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _indicesMatrix) {
    let _k = _size_1(_indicesMatrix);
    return _if_3(_equalsSign_2(_k, 0n), function () {
      return _error_2(_self, "atAllPath: no indices");
    }, function () {
      let _a = _atAll_2(_self, _at_2(_indicesMatrix, 1n));
      return _if_3(_equalsSign_2(_k, 1n), function () {
        return _a;
      }, function () {
        return _collect_2(_a, function (_each) {
          return _atAllPath_2(_each, _allButFirst_1(_indicesMatrix));
        });
      });
    });
  },
], [
  ["atAllPin"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0QWxsVXNpbmcoaW5kZXhMaXN0LCBhdFBpbi8yKQoJfQ==",
  function (_self, _indexList) {
    return _atAllUsing_3(_self, _indexList, _atPin_2);
  },
], [
  ["atAllPutInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBzaXplID0gc2VsZi5zaXplOwoJCShzaXplID4gNTApLmlmIHsKCQkJc2VsZi5mcm9tVG9QdXQhKDEsIHNlbGYuc2l6ZSwgYW5PYmplY3QpCgkJfSB7CgkJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJCXNlbGZbaW5kZXhdIDo9IGFuT2JqZWN0CgkJCX0KCQl9OwoJCWFuT2JqZWN0Cgl9",
  function (_self, _anObject) {
    let _size = _size_1(_self);
    _if_3(_greaterThanSign_2(_size, 50n), function () {
      return _fromToPutInPlace_4(_self, 1n, _size_1(_self), _anObject);
    }, function () {
      return _indicesDo_2(_self, function (_index) {
        return _putInPlace_3(_self, _index, _anObject);
      });
    });
    return _anObject;
  },
], [
  ["atAllSymmetrical"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0QWxsVXNpbmcoaW5kZXhMaXN0LCBhdFN5bW1ldHJpY2FsLzIpCgl9",
  function (_self, _indexList) {
    return _atAllUsing_3(_self, _indexList, _atSymmetrical_2);
  },
], [
  ["atAllUsing"],
  ["self", "indexList", "aFunction/2"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IDphRnVuY3Rpb24vMiB8CgkJaW5kZXhMaXN0LmF0VmVjdG9yT3JFbGVtZW50d2lzZSB7IDppbmRleExpc3QgfAoJCQlpbmRleExpc3QuY29sbGVjdEludG8hKAoJCQkJeyA6aSB8CgkJCQkJYUZ1bmN0aW9uKHNlbGYsIGkpCgkJCQl9LAoJCQkJc2VsZi5uZXdPZlNpemUoaW5kZXhMaXN0LnNpemUpCgkJCSkKCQl9Cgl9",
  function (_self, _indexList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _indexList, _aFunction_2",
    );

    return _atVectorOrElementwise_2(_indexList, function (_indexList) {
      return _collectIntoInPlace_3(_indexList, function (_i) {
        return _aFunction_2(_self, _i);
      }, _newOfSize_2(_self, _size_1(_indexList)));
    });
  },
], [
  ["atAllValid"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0T3JNaXNzaW5nQWxsKGluZGV4TGlzdCkuZGVsZXRlTWlzc2luZwoJfQ==",
  function (_self, _indexList) {
    return _deleteMissing_1(_atOrMissingAll_2(_self, _indexList));
  },
], [
  ["atAllWrap"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0QWxsVXNpbmcoaW5kZXhMaXN0LCBhdFdyYXAvMikKCX0=",
  function (_self, _indexList) {
    return _atAllUsing_3(_self, _indexList, _atWrap_2);
  },
], [
  ["atFold"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGZbc2VsZi5mb2xkZWRJbmRleChpbmRleCldCgl9",
  function (_self, _index) {
    return _at_2(_self, _foldedIndex_2(_self, _index));
  },
], [
  ["atLastPutInPlace"],
  ["self", "indexFromEnd", "anObject"],
  "eyA6c2VsZiA6aW5kZXhGcm9tRW5kIDphbk9iamVjdCB8CgkJc2VsZltzZWxmLnNpemUgKyAxIC0gaW5kZXhGcm9tRW5kXSA6PSBhbk9iamVjdAoJfQ==",
  function (_self, _indexFromEnd, _anObject) {
    return _putInPlace_3(
      _self,
      _hyphenMinus_2(_plusSign_2(_size_1(_self), 1n), _indexFromEnd),
      _anObject,
    );
  },
], [
  ["atMod"],
  ["self", "index", "n"],
  "eyA6c2VsZiA6aW5kZXggOm4gfAoJCXNlbGZbaW5kZXggLSAxICUgbiArIDFdCgl9",
  function (_self, _index, _n) {
    return _at_2(
      _self,
      _plusSign_2(_percentSign_2(_hyphenMinus_2(_index, 1n), _n), 1n),
    );
  },
], [
  ["atMod"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCBuID0gc2VsZi5zaXplOwoJCXNlbGZbaW5kZXggLSAxICUgbiArIDFdCgl9",
  function (_self, _index) {
    let _n = _size_1(_self);
    return _at_2(
      _self,
      _plusSign_2(_percentSign_2(_hyphenMinus_2(_index, 1n), _n), 1n),
    );
  },
], [
  ["atOrMissingAll"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0QWxsVXNpbmcoaW5kZXhMaXN0LCBhdE9yTWlzc2luZy8yKQoJfQ==",
  function (_self, _indexList) {
    return _atAllUsing_3(_self, _indexList, _atOrMissing_2);
  },
], [
  ["atOrNilAll"],
  ["self", "indexList"],
  "eyA6c2VsZiA6aW5kZXhMaXN0IHwKCQlzZWxmLmF0QWxsVXNpbmcoaW5kZXhMaXN0LCBhdE9yTmlsLzIpCgl9",
  function (_self, _indexList) {
    return _atAllUsing_3(_self, _indexList, _atOrNil_2);
  },
], [
  ["atPin"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGZbc2VsZi5waW5uZWRJbmRleChpbmRleCldCgl9",
  function (_self, _index) {
    return _at_2(_self, _pinnedIndex_2(_self, _index));
  },
], [
  ["atSymmetrical"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWluZGV4LmlzSW50ZWdlclZhbHVlZE51bWJlci5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignYXRTeW1tZXRyaWNhbDogaW52YWxpZCBpbmRleCcpCgkJfTsKCQkoaW5kZXggPiAwKS5pZiB7CgkJCXNlbGYuYXQoaW5kZXgpCgkJfSB7CgkJCXNlbGYuYXQoc2VsZi5zaXplICsgaW5kZXggKyAxKQoJCX0KCX0=",
  function (_self, _index) {
    _ifFalse_2(_isIntegerValuedNumber_1(_index), function () {
      return _error_2(_self, "atSymmetrical: invalid index");
    });
    return _if_3(_greaterThanSign_2(_index, 0n), function () {
      return _at_2(_self, _index);
    }, function () {
      return _at_2(_self, _plusSign_2(_plusSign_2(_size_1(_self), _index), 1n));
    });
  },
], [
  ["atUsing"],
  ["self", "operand", "aFunction/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzEgfAoJCW9wZXJhbmQuaXNDb2xsZWN0aW9uLmlmIHsKCQkJbGV0IGFuc3dlciA9IHNlbGYubmV3T2ZTaXplKG9wZXJhbmQuc2l6ZSk7CgkJCW9wZXJhbmQuaW5kaWNlc0RvIHsgOmVhY2ggfAoJCQkJYW5zd2VyW2VhY2hdIDo9IGFGdW5jdGlvbihvcGVyYW5kLmF0KGVhY2gpKQoJCQl9OwoJCQlhbnN3ZXIKCQl9IHsKCQkJYUZ1bmN0aW9uKHNlbGYsIG9wZXJhbmQpCgkJfQoJfQ==",
  function (_self, _operand, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _operand, _aFunction_1",
    );

    return _if_3(_isCollection_1(_operand), function () {
      let _answer = _newOfSize_2(_self, _size_1(_operand));
      _indicesDo_2(_operand, function (_each) {
        return _putInPlace_3(
          _answer,
          _each,
          _aFunction_1(_at_2(_operand, _each)),
        );
      });
      return _answer;
    }, function () {
      return _aFunction_2(_self, _operand);
    });
  },
], [
  ["atWrap"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCBrID0gaW5kZXgud3JhcEV4Y2x1c2l2ZSgxTCwgc2VsZi5zaXplICsgMUwpOwoJCXNlbGYuYXQoaykKCX0=",
  function (_self, _index) {
    let _k = _wrapExclusive_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
    return _at_2(_self, _k);
  },
], [
  ["before"],
  ["self", "target"],
  "eyA6c2VsZiA6dGFyZ2V0IHwKCQlzZWxmLmJlZm9yZUlmQWJzZW50KHRhcmdldCkgewoJCQlzZWxmLmVycm9yTm90Rm91bmQodGFyZ2V0KQoJCX0KCX0=",
  function (_self, _target) {
    return _beforeIfAbsent_3(_self, _target, function () {
      return _errorNotFound_2(_self, _target);
    });
  },
], [
  ["beforeIfAbsent"],
  ["self", "target", "exceptionFunction/0"],
  "eyA6c2VsZiA6dGFyZ2V0IDpleGNlcHRpb25GdW5jdGlvbi8wIHwKCQlsZXQgaW5kZXggPSBzZWxmLmluZGV4T2YodGFyZ2V0KTsKCQkoaW5kZXggPCAyKS5pZiB7CgkJCWV4Y2VwdGlvbkZ1bmN0aW9uKCkKCQl9IHsKCQkJc2VsZltpbmRleCAtIDFdCgkJfQoJfQ==",
  function (_self, _target, _exceptionFunction_0) {
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _target, _exceptionFunction_0",
    );

    let _index = _indexOf_2(_self, _target);
    return _if_3(_lessThanSign_2(_index, 2n), function () {
      return _exceptionFunction_0();
    }, function () {
      return _at_2(_self, _hyphenMinus_2(_index, 1n));
    });
  },
], [
  ["beginsWith"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWFMaXN0LmlzU2VxdWVuY2UuaWYgewoJCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJCShzZWxmLnNpemUgPCBhTGlzdC5zaXplKS5pZlRydWUgewoJCQkJCWZhbHNlLnJldHVybgoJCQkJfTsKCQkJCWFMaXN0LmluZGljZXNEbyB7IDppbmRleCB8CgkJCQkJKGFMaXN0W2luZGV4XSA9IHNlbGZbaW5kZXhdKS5pZkZhbHNlIHsKCQkJCQkJZmFsc2UucmV0dXJuCgkJCQkJfQoJCQkJfTsKCQkJCXRydWUKCQkJfQoJCX0gewoJCQlzZWxmLmVycm9yKCdAU2VxdWVuY2U+PmJlZ2luc1dpdGg6IG5vdCBhIHNlcXVlbmNlJykKCQl9Cgl9",
  function (_self, _aList) {
    return _if_3(_isSequence_1(_aList), function () {
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _ifTrue_2(
          _lessThanSign_2(_size_1(_self), _size_1(_aList)),
          function () {
            return _return_1(false);
          },
        );
        _indicesDo_2(_aList, function (_index) {
          return _ifFalse_2(
            _equalsSign_2(_at_2(_aList, _index), _at_2(_self, _index)),
            function () {
              return _return_1(false);
            },
          );
        });
        return true;
      });
    }, function () {
      return _error_2(_self, "@Sequence>>beginsWith: not a sequence");
    });
  },
], [
  ["beginsWithAny"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmFueVNhdGlzZnkgeyA6cHJlZml4IHwKCQkJc2VsZi5iZWdpbnNXaXRoKHByZWZpeCkKCQl9Cgl9",
  function (_self, _aCollection) {
    return _anySatisfy_2(_aCollection, function (_prefix) {
      return _beginsWith_2(_self, _prefix);
    });
  },
], [
  ["binaryContraction"],
  ["n"],
  "eyA6biB8CgkJbi5mcm9tRGlnaXRzKDJMKQoJfQ==",
  function (_n) {
    return _fromDigits_2(_n, 2n);
  },
], [
  ["binaryDetectIndex"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc2l6ZS5iaW5hcnlEZXRlY3RJbmRleCB7IDppIHwKCQkJYUZ1bmN0aW9uKHNlbGZbaV0pCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _binaryDetectIndex_2(_size_1(_self), function (_i) {
      return _aFunction_1(_at_2(_self, _i));
    });
  },
], [
  ["binarySearch"],
  ["self", "item"],
  "eyA6c2VsZiA6aXRlbSB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGkgPSBuLmJpbmFyeURldGVjdEluZGV4IHsgOmVhY2ggfAoJCQlzZWxmW2VhY2hdID49IGl0ZW0KCQl9OwoJCSgoaSA8PSBuKSAmIHsgc2VsZltpXSA9IGl0ZW0gfSkuaWYgewoJCQlpCgkJfSB7CgkJCTAKCQl9Cgl9",
  function (_self, _item) {
    let _n = _size_1(_self);
    let _i = _binaryDetectIndex_2(_n, function (_each) {
      return _greaterThanSignEqualsSign_2(_at_2(_self, _each), _item);
    });
    return _if_3(
      _ampersand_2(_lessThanSignEqualsSign_2(_i, _n), function () {
        return _equalsSign_2(_at_2(_self, _i), _item);
      }),
      function () {
        return _i;
      },
      function () {
        return 0n;
      },
    );
  },
], [
  ["binarySearchLeftmost"],
  ["self", "item"],
  "eyA6c2VsZiA6aXRlbSB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGwgPSAwOwoJCWxldCByID0gbjsKCQl7IGwgPCByIH0ud2hpbGVUcnVlIHsKCQkJbGV0IG0gPSBmbG9vcigobCArIHIpIC8gMik7CgkJCShzZWxmW20gKyAxXSA8IGl0ZW0pLmlmIHsKCQkJCWwgOj0gbSArIDEKCQkJfSB7CgkJCQlyIDo9IG0KCQkJfQoJCX07CgkJKGwgPCBuICYgeyBzZWxmW2wgKyAxXSA9IGl0ZW0gfSkuaWYgewoJCQlsICsgMQoJCX0gewoJCQlsCgkJfQoJfQ==",
  function (_self, _item) {
    let _n = _size_1(_self);
    let _l = 0n;
    let _r = _n;
    _whileTrue_2(function () {
      return _lessThanSign_2(_l, _r);
    }, function () {
      let _m = _floor_1(_solidus_2(_plusSign_2(_l, _r), 2n));
      return _if_3(
        _lessThanSign_2(_at_2(_self, _plusSign_2(_m, 1n)), _item),
        function () {
          return _l = _plusSign_2(_m, 1n);
        },
        function () {
          return _r = _m;
        },
      );
    });
    return _if_3(
      _ampersand_2(_lessThanSign_2(_l, _n), function () {
        return _equalsSign_2(_at_2(_self, _plusSign_2(_l, 1n)), _item);
      }),
      function () {
        return _plusSign_2(_l, 1n);
      },
      function () {
        return _l;
      },
    );
  },
], [
  ["binarySearchRightmost"],
  ["self", "item"],
  "eyA6c2VsZiA6aXRlbSB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGwgPSAwOwoJCWxldCByID0gbjsKCQl7IGwgPCByIH0ud2hpbGVUcnVlIHsKCQkJbGV0IG0gPSBmbG9vcigobCArIHIpIC8gMik7CgkJCShzZWxmW20gKyAxXSA+IGl0ZW0pLmlmIHsKCQkJCXIgOj0gbQoJCQl9IHsKCQkJCWwgOj0gbSArIDEKCQkJfQoJCX07CgkJKHIgPSAwKS5pZiB7CgkJCTEKCQl9IHsKCQkJKHIgPSBuKS5pZiB7CgkJCQluICsgMQoJCQl9IHsKCQkJCShzZWxmW3JdID0gaXRlbSkuaWYgewoJCQkJCXIKCQkJCX0gewoJCQkJCXIgKyAxCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _item) {
    let _n = _size_1(_self);
    let _l = 0n;
    let _r = _n;
    _whileTrue_2(function () {
      return _lessThanSign_2(_l, _r);
    }, function () {
      let _m = _floor_1(_solidus_2(_plusSign_2(_l, _r), 2n));
      return _if_3(
        _greaterThanSign_2(_at_2(_self, _plusSign_2(_m, 1n)), _item),
        function () {
          return _r = _m;
        },
        function () {
          return _l = _plusSign_2(_m, 1n);
        },
      );
    });
    return _if_3(_equalsSign_2(_r, 0n), function () {
      return 1n;
    }, function () {
      return _if_3(_equalsSign_2(_r, _n), function () {
        return _plusSign_2(_n, 1n);
      }, function () {
        return _if_3(_equalsSign_2(_at_2(_self, _r), _item), function () {
          return _r;
        }, function () {
          return _plusSign_2(_r, 1n);
        });
      });
    });
  },
], [
  ["bisect"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYmluYXJ5U2VhcmNoUmlnaHRtb3N0KGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _binarySearchRightmost_2(_self, _anObject);
  },
], [
  ["cartesianIndex"],
  ["shape", "i"],
  "eyA6c2hhcGUgSW50ZWdlclZlY3RvciA6aSBJbnRlZ2VyIHwKCQkoaSAtIDFMKS5taXhlZFJhZGl4RW5jb2RlKHNoYXBlKSArIDFMCgl9",
  function (_shape, _i) {
    _shape = _IntegerVector_1(_shape);
    _i = _Integer_1(_i);
    return _plusSign_2(_mixedRadixEncode_2(_hyphenMinus_2(_i, 1n), _shape), 1n);
  },
], [
  ["catenate", "plusSignPlusSign"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmNhdGVuYXRlVmFsdWVzU2VwYXJhdGVkQnkoW10sIHNlbGYuYW55T25lLnNwZWNpZXMpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return _self;
    }, function () {
      return _catenateValuesSeparatedBy_3(
        _self,
        [],
        _species_1(_anyOne_1(_self)),
      );
    });
  },
], [
  ["catenateStrict"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZWxlbWVudFR5cGUgPSBzZWxmLnR5cGVOYW1lKS5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignQFNlcXVlbmNlPj5jYXRlbmF0ZVN0cmljdDogaW52YWxpZCBlbGVtZW50IHR5cGUnKQoJCX07CgkJc2VsZi5jYXRlbmF0ZQoJfQ==",
  function (_self) {
    _ifFalse_2(
      _equalsSign_2(_elementType_1(_self), _typeName_1(_self)),
      function () {
        return _error_2(
          _self,
          "@Sequence>>catenateStrict: invalid element type",
        );
      },
    );
    return _catenate_1(_self);
  },
], [
  ["catenateValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXRlbmF0ZVZhbHVlc1NlcGFyYXRlZEJ5KFtdLCBzZWxmLnNwZWNpZXMpCgl9",
  function (_self) {
    return _catenateValuesSeparatedBy_3(_self, [], _species_1(_self));
  },
], [
  ["catenateValuesSeparatedBy"],
  ["self", "aList", "new/1"],
  "eyA6c2VsZiA6YUxpc3QgOm5ldy8xIHwKCQlzZWxmLmlmRW1wdHkgewoJCQlzZWxmLmNvcHkKCQl9IHsKCQkJbGV0IGFuc3dlclNpemUgPSBzZWxmLmluamVjdEludG8oMCkgeyA6c3VtIDplYWNoIHwKCQkJCXN1bSArIGVhY2guc2l6ZQoJCQl9ICsgKHNlbGYuc2l6ZSAtIDEgKiBhTGlzdC5zaXplKTsKCQkJbGV0IGFuc3dlciA9IG5ldyhhbnN3ZXJTaXplKTsKCQkJbGV0IGluZGV4ID0gMTsKCQkJbGV0IHB1dEl0ZW1zISA9IHsgOml0ZW1zIHwKCQkJCWl0ZW1zLmRvIHsgOml0ZW0gfAoJCQkJCWFuc3dlcltpbmRleF0gOj0gaXRlbTsKCQkJCQlpbmRleCA6PSBpbmRleCArIDEKCQkJCX0KCQkJfTsKCQkJc2VsZi5hbGxCdXRMYXN0RG8geyA6ZWFjaCB8CgkJCQlwdXRJdGVtcyEoZWFjaCk7CgkJCQlwdXRJdGVtcyEoYUxpc3QpCgkJCX07CgkJCXB1dEl0ZW1zIShzZWxmLmxhc3QpOwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_self, _aList, _new_1) {
    sl.splArityCheck(
      _new_1,
      1,
      "Function definition: _self, _aList, _new_1",
    );

    return _ifEmpty_3(_self, function () {
      return _copy_1(_self);
    }, function () {
      let _answerSize = _plusSign_2(
        _injectInto_3(_self, 0n, function (_sum, _each) {
          return _plusSign_2(_sum, _size_1(_each));
        }),
        _asterisk_2(_hyphenMinus_2(_size_1(_self), 1n), _size_1(_aList)),
      );
      let _answer = _new_1(_answerSize);
      let _index = 1n;
      let _putItemsInPlace_1 = function (_items) {
        return _do_2(_items, function (_item) {
          _putInPlace_3(_answer, _index, _item);
          return _index = _plusSign_2(_index, 1n);
        });
      };
      sl.splArityCheck(
        _putItemsInPlace_1,
        1,
        "Initializer: _putItemsInPlace_1",
      );
      _allButLastDo_2(_self, function (_each) {
        _putItemsInPlace_1(_each);
        return _putItemsInPlace_1(_aList);
      });
      _putItemsInPlace_1(_last_1(_self));
      return _answer;
    });
  },
], [
  ["chineseRemainder"],
  ["r", "m"],
  "eyA6ciA6bSB8CgkJbGV0IHAgPSBtLnByb2R1Y3Q7CgkJbGV0IHEgPSBtLndpdGhDb2xsZWN0KHIpIHsgOmkgOmogfAoJCQlsZXQgYSA9IHAgLy8gaTsKCQkJaiAqIGEubW9kdWxhckludmVyc2UoaSkgKiBhCgkJfS5zdW07CgkJcSAlIHAKCX0=",
  function (_r, _m) {
    let _p = _product_1(_m);
    let _q = _sum_1(_withCollect_3(_m, _r, function (_i, _j) {
      let _a = _solidusSolidus_2(_p, _i);
      return _asterisk_2(_asterisk_2(_j, _modularInverse_2(_a, _i)), _a);
    }));
    return _percentSign_2(_q, _p);
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ld09mU2l6ZShzZWxmLnNpemUpOwoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJYW5zd2VyW2luZGV4XSA6PSBhRnVuY3Rpb24oc2VsZltpbmRleF0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = _newOfSize_2(_self, _size_1(_self));
    _indicesDo_2(_self, function (_index) {
      return _putInPlace_3(_answer, _index, _aFunction_1(_at_2(_self, _index)));
    });
    return _answer;
  },
], [
  ["collectInPlace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJc2VsZltpbmRleF0gOj0gYUZ1bmN0aW9uKHNlbGZbaW5kZXhdKQoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    _indicesDo_2(_self, function (_index) {
      return _putInPlace_3(_self, _index, _aFunction_1(_at_2(_self, _index)));
    });
    return _self;
  },
], [
  ["compare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5sZXhpY29ncmFwaGljQ29tcGFyZShvcGVyYW5kKQoJfQ==",
  function (_self, _operand) {
    return _lexicographicCompare_2(_self, _operand);
  },
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYuY29weVJlcGxhY2VGcm9tVG9XaXRoKAoJCQlzZWxmLnNpemUgKyAxLAoJCQlzZWxmLnNpemUsCgkJCWFMaXN0CgkJKQoJfQ==",
  function (_self, _aList) {
    return _copyReplaceFromToWith_4(
      _self,
      _plusSign_2(_size_1(_self), 1n),
      _size_1(_self),
      _aList,
    );
  },
], [
  ["constantArray"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNWZWN0b3IuaWYgewoJCQlMaXN0KHNlbGYucHJvZHVjdCwgYW5PYmplY3QpLnJlc2hhcGVMaXN0KHNlbGYpCgkJfSB7CgkJCWFuT2JqZWN0LmFkYXB0VG9Db2xsZWN0aW9uQW5kQXBwbHkoc2VsZiwgY29uc3RhbnRBcnJheS8yKQoJCX0KCX0=",
  function (_self, _anObject) {
    return _if_3(_isVector_1(_self), function () {
      return _reshapeList_2(_List_2(_product_1(_self), _anObject), _self);
    }, function () {
      return _adaptToCollectionAndApply_3(_anObject, _self, _constantArray_2);
    });
  },
], [
  ["convergents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmVmaXhlcy5jb2xsZWN0KGZyb21Db250aW51ZWRGcmFjdGlvbi8xKQoJfQ==",
  function (_self) {
    return _collect_2(_prefixes_1(_self), _fromContinuedFraction_1);
  },
], [
  ["copyFromTo"],
  ["self", "start", "stop"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgfAoJCTFMLnRvQXNDb2xsZWN0KHN0b3AgLSBzdGFydCArIDFMLCBzZWxmKSB7IDppbmRleCB8CgkJCXNlbGZbaW5kZXggKyBzdGFydCAtIDFMXQoJCX0KCX0=",
  function (_self, _start, _stop) {
    return _toAsCollect_4(
      1n,
      _plusSign_2(_hyphenMinus_2(_stop, _start), 1n),
      _self,
      function (_index) {
        return _at_2(_self, _hyphenMinus_2(_plusSign_2(_index, _start), 1n));
      },
    );
  },
], [
  ["copyFromToInto"],
  ["self", "start", "stop", "aList"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOmFMaXN0IHwKCQkxTC50b0RvKHN0b3AgLSBzdGFydCArIDFMKSB7IDppbmRleCB8CgkJCWFMaXN0W2luZGV4XSA6PSBzZWxmW2luZGV4ICsgc3RhcnQgLSAxTF0KCQl9Cgl9",
  function (_self, _start, _stop, _aList) {
    return _toDo_3(
      1n,
      _plusSign_2(_hyphenMinus_2(_stop, _start), 1n),
      function (_index) {
        return _putInPlace_3(
          _aList,
          _index,
          _at_2(_self, _hyphenMinus_2(_plusSign_2(_index, _start), 1n)),
        );
      },
    );
  },
], [
  ["copyFromToPin"],
  ["self", "start", "stop"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgfAoJCTFMLnRvQXNDb2xsZWN0KHN0b3AgLSBzdGFydCArIDFMLCBzZWxmKSB7IDppbmRleCB8CgkJCXNlbGYuYXRQaW4oaW5kZXggKyBzdGFydCAtIDFMKQoJCX0KCX0=",
  function (_self, _start, _stop) {
    return _toAsCollect_4(
      1n,
      _plusSign_2(_hyphenMinus_2(_stop, _start), 1n),
      _self,
      function (_index) {
        return _atPin_2(_self, _hyphenMinus_2(_plusSign_2(_index, _start), 1n));
      },
    );
  },
], [
  ["copyFromToWrap"],
  ["self", "start", "stop"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgfAoJCTFMLnRvQXNDb2xsZWN0KHN0b3AgLSBzdGFydCArIDFMLCBzZWxmKSB7IDppbmRleCB8CgkJCXNlbGYuYXRXcmFwKGluZGV4ICsgc3RhcnQgLSAxTCkKCQl9Cgl9",
  function (_self, _start, _stop) {
    return _toAsCollect_4(
      1n,
      _plusSign_2(_hyphenMinus_2(_stop, _start), 1n),
      _self,
      function (_index) {
        return _atWrap_2(
          _self,
          _hyphenMinus_2(_plusSign_2(_index, _start), 1n),
        );
      },
    );
  },
], [
  ["copyReplaceAllWith"],
  ["self", "old", "new"],
  "eyA6c2VsZiA6b2xkIDpuZXcgfAoJCWxldCBpbmRleExpc3QgPSBzZWxmLmluZGljZXNPZlN1YnN0cmluZyhvbGQpOwoJCWluZGV4TGlzdC5pc0VtcHR5LmlmIHsKCQkJc2VsZi5jb3B5CgkJfSB7CgkJCWxldCBuID0gbmV3LnNpemU7CgkJCShvbGQuc2l6ZSA9IG4pLmlmIHsKCQkJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJCQlpbmRleExpc3QuZG8geyA6aSB8CgkJCQkJYW5zd2VyLnJlcGxhY2VGcm9tVG9XaXRoIShpLCBpICsgbiAtIDFMLCBuZXcpCgkJCQl9OwoJCQkJYW5zd2VyCgkJCX0gewoJCQkJbGV0IGFuc3dlciA9IFtdOwoJCQkJbGV0IGkgPSAxTDsKCQkJCWxldCBrID0gb2xkLnNpemU7CgkJCQlpbmRleExpc3QuZG8geyA6aiB8CgkJCQkJYW5zd2VyLmFkZCEoc2VsZi5jb3B5RnJvbVRvKGksIGogLSAxTCkpOwoJCQkJCWFuc3dlci5hZGQhKG5ldyk7CgkJCQkJaSA6PSBqICsgawoJCQkJfTsKCQkJCWFuc3dlci5hZGQhKHNlbGYuY29weUZyb21UbyhpLCBzZWxmLnNpemUpKTsKCQkJCWFuc3dlci5jYXRlbmF0ZQoJCQl9CgkJfQoJfQ==",
  function (_self, _old, _new) {
    let _indexList = _indicesOfSubstring_2(_self, _old);
    return _if_3(_isEmpty_1(_indexList), function () {
      return _copy_1(_self);
    }, function () {
      let _n = _size_1(_new);
      return _if_3(_equalsSign_2(_size_1(_old), _n), function () {
        let _answer = _copy_1(_self);
        _do_2(_indexList, function (_i) {
          return _replaceFromToWithInPlace_4(
            _answer,
            _i,
            _hyphenMinus_2(_plusSign_2(_i, _n), 1n),
            _new,
          );
        });
        return _answer;
      }, function () {
        let _answer = [];
        let _i = 1n;
        let _k = _size_1(_old);
        _do_2(_indexList, function (_j) {
          _addInPlace_2(
            _answer,
            _copyFromTo_3(_self, _i, _hyphenMinus_2(_j, 1n)),
          );
          _addInPlace_2(_answer, _new);
          return _i = _plusSign_2(_j, _k);
        });
        _addInPlace_2(_answer, _copyFromTo_3(_self, _i, _size_1(_self)));
        return _catenate_1(_answer);
      });
    });
  },
], [
  ["copyReplaceFromToWith"],
  ["self", "start", "stop", "aCollection"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOmFDb2xsZWN0aW9uIHwKCQlsZXQgZW5kID0gc3RhcnQgLSAxTCArIGFDb2xsZWN0aW9uLnNpemU7CgkJbGV0IG5ld1NpemUgPSBzZWxmLnNpemUgKyBlbmQgLSBzdG9wOwoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ld09mU2l6ZShuZXdTaXplKTsKCQkoc3RhcnQgPiAxTCkuaWZUcnVlIHsKCQkJYW5zd2VyLnJlcGxhY2VGcm9tVG9XaXRoU3RhcnRpbmdBdCEoMUwsIHN0YXJ0IC0gMUwsIHNlbGYsIDFMKQoJCX07CgkJKHN0YXJ0IDw9IGVuZCkuaWZUcnVlIHsKCQkJYW5zd2VyLnJlcGxhY2VGcm9tVG9XaXRoU3RhcnRpbmdBdCEoc3RhcnQsIGVuZCwgYUNvbGxlY3Rpb24sIDFMKQoJCX07CgkJKGVuZCA8IG5ld1NpemUpLmlmVHJ1ZSB7CgkJCWFuc3dlci5yZXBsYWNlRnJvbVRvV2l0aFN0YXJ0aW5nQXQhKGVuZCArIDFMLCBuZXdTaXplLCBzZWxmLCBzdG9wICsgMUwpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _start, _stop, _aCollection) {
    let _end = _plusSign_2(_hyphenMinus_2(_start, 1n), _size_1(_aCollection));
    let _newSize = _hyphenMinus_2(_plusSign_2(_size_1(_self), _end), _stop);
    let _answer = _newOfSize_2(_self, _newSize);
    _ifTrue_2(_greaterThanSign_2(_start, 1n), function () {
      return _replaceFromToWithStartingAtInPlace_5(
        _answer,
        1n,
        _hyphenMinus_2(_start, 1n),
        _self,
        1n,
      );
    });
    _ifTrue_2(_lessThanSignEqualsSign_2(_start, _end), function () {
      return _replaceFromToWithStartingAtInPlace_5(
        _answer,
        _start,
        _end,
        _aCollection,
        1n,
      );
    });
    _ifTrue_2(_lessThanSign_2(_end, _newSize), function () {
      return _replaceFromToWithStartingAtInPlace_5(
        _answer,
        _plusSign_2(_end, 1n),
        _newSize,
        _self,
        _plusSign_2(_stop, 1n),
      );
    });
    return _answer;
  },
], [
  ["copyReplaceFromToWithObject"],
  ["self", "start", "stop", "anObject"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOmFuT2JqZWN0IHwKCQlzZWxmLmNvcHlSZXBsYWNlRnJvbVRvV2l0aCgKCQkJc3RhcnQsCgkJCXN0b3AsCgkJCUxpc3QoCgkJCQkoc3RvcCAtIHN0YXJ0ICsgMUwpLm1heCgxTCksCgkJCQlhbk9iamVjdAoJCQkpCgkJKQoJfQ==",
  function (_self, _start, _stop, _anObject) {
    return _copyReplaceFromToWith_4(
      _self,
      _start,
      _stop,
      _List_2(
        _max_2(_plusSign_2(_hyphenMinus_2(_stop, _start), 1n), 1n),
        _anObject,
      ),
    );
  },
], [
  ["copyUpThrough"],
  ["self", "anElement"],
  "eyA6c2VsZiA6YW5FbGVtZW50IHwKCQlsZXQgaW5kZXggPSBzZWxmLmluZGV4T2YoYW5FbGVtZW50KTsKCQkoaW5kZXggPSAwTCkuaWYgewoJCQlzZWxmLmNvcHkKCQl9IHsKCQkJc2VsZi5maXJzdChpbmRleCkKCQl9Cgl9",
  function (_self, _anElement) {
    let _index = _indexOf_2(_self, _anElement);
    return _if_3(_equalsSign_2(_index, 0n), function () {
      return _copy_1(_self);
    }, function () {
      return _first_2(_self, _index);
    });
  },
], [
  ["copyUpTo"],
  ["self", "anElement"],
  "eyA6c2VsZiA6YW5FbGVtZW50IHwKCQlsZXQgaW5kZXggPSBzZWxmLmluZGV4T2YoYW5FbGVtZW50KTsKCQkoaW5kZXggPSAwTCkuaWYgewoJCQlzZWxmLmNvcHkKCQl9IHsKCQkJc2VsZi5maXJzdChpbmRleCAtIDFMKQoJCX0KCX0=",
  function (_self, _anElement) {
    let _index = _indexOf_2(_self, _anElement);
    return _if_3(_equalsSign_2(_index, 0n), function () {
      return _copy_1(_self);
    }, function () {
      return _first_2(_self, _hyphenMinus_2(_index, 1n));
    });
  },
], [
  ["copyUpToLast"],
  ["self", "anElement"],
  "eyA6c2VsZiA6YW5FbGVtZW50IHwKCQlsZXQgaW5kZXggPSBzZWxmLmxhc3RJbmRleE9mKGFuRWxlbWVudCk7CgkJKGluZGV4ID0gMEwpLmlmIHsKCQkJc2VsZi5jb3B5CgkJfSB7CgkJCXNlbGYuZmlyc3QoaW5kZXggLSAxTCkKCQl9Cgl9",
  function (_self, _anElement) {
    let _index = _lastIndexOf_2(_self, _anElement);
    return _if_3(_equalsSign_2(_index, 0n), function () {
      return _copy_1(_self);
    }, function () {
      return _first_2(_self, _hyphenMinus_2(_index, 1n));
    });
  },
], [
  ["copyWithFirst"],
  ["self", "newElement"],
  "eyA6c2VsZiA6bmV3RWxlbWVudCB8CgkJbGV0IGFuc3dlciA9IHNlbGYuY29weTsKCQlhbnN3ZXIuYWRkRmlyc3QhKG5ld0VsZW1lbnQpOwoJCWFuc3dlcgoJfQ==",
  function (_self, _newElement) {
    let _answer = _copy_1(_self);
    _addFirstInPlace_2(_answer, _newElement);
    return _answer;
  },
], [
  ["cumulativeMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuKG1heC8yKQoJfQ==",
  function (_self) {
    return _scan_2(_self, _max_2);
  },
], [
  ["cumulativeMin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuKG1pbi8yKQoJfQ==",
  function (_self) {
    return _scan_2(_self, _min_2);
  },
], [
  ["decimalContraction"],
  ["n"],
  "eyA6biB8CgkJbi5mcm9tRGlnaXRzKDEwTCkKCX0=",
  function (_n) {
    return _fromDigits_2(_n, 10n);
  },
], [
  ["deepReplaceInPlace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJbGV0IGVudHJ5ID0gc2VsZltpbmRleF07CgkJCWVudHJ5LmlzU2VxdWVuY2UuaWYgewoJCQkJZW50cnkuZGVlcFJlcGxhY2UhKGFGdW5jdGlvbi8xKQoJCQl9IHsKCQkJCXNlbGZbaW5kZXhdIDo9IGFGdW5jdGlvbihlbnRyeSkKCQkJfQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _indicesDo_2(_self, function (_index) {
      let _entry = _at_2(_self, _index);
      return _if_3(_isSequence_1(_entry), function () {
        return _deepReplaceInPlace_2(_entry, _aFunction_1);
      }, function () {
        return _putInPlace_3(_self, _index, _aFunction_1(_entry));
      });
    });
  },
], [
  ["deleteAdjacentDuplicates"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCVtdCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBbc2VsZi5maXJzdF07CgkJCXNlbGYuYWRqYWNlbnRQYWlyc0RvIHsgOmkgOmogfAoJCQkJYUZ1bmN0aW9uKGksIGopLmlmRmFsc2UgewoJCQkJCWFuc3dlci5hZGQhKGopCgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _if_3(_isEmpty_1(_self), function () {
      return [];
    }, function () {
      let _answer = [_first_1(_self)];
      _adjacentPairsDo_2(_self, function (_i, _j) {
        return _ifFalse_2(_aFunction_2(_i, _j), function () {
          return _addInPlace_2(_answer, _j);
        });
      });
      return _answer;
    });
  },
], [
  ["deleteAdjacentDuplicates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWxldGVBZGphY2VudER1cGxpY2F0ZXMoaXNFcXVhbC8yKQoJfQ==",
  function (_self) {
    return _deleteAdjacentDuplicates_2(_self, _isEqual_2);
  },
], [
  ["deriveRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJUmFuZ2UoMSwgMCwgMSkKCQl9IHsKCQkJKHNlbGYuc2l6ZSA9IDEpLmlmIHsKCQkJCVJhbmdlKHNlbGYuZmlyc3QsIHNlbGYuZmlyc3QsIDEpCgkJCX0gewoJCQkJc2VsZi5pc0FyaXRobWV0aWNQcm9ncmVzc2lvbi5pZiB7CgkJCQkJUmFuZ2Uoc2VsZi5maXJzdCwgc2VsZi5sYXN0LCBzZWxmLnNlY29uZCAtIHNlbGYuZmlyc3QpCgkJCQl9IHsKCQkJCQlzZWxmLmVycm9yKCdAU2VxdWVuY2U+PmRlcml2ZVJhbmdlOiBub3QgYW4gYXJpdGhtZXRpYyBzZXJpZXMnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return _Range_3(1n, 0n, 1n);
    }, function () {
      return _if_3(_equalsSign_2(_size_1(_self), 1n), function () {
        return _Range_3(_first_1(_self), _first_1(_self), 1n);
      }, function () {
        return _if_3(_isArithmeticProgression_1(_self), function () {
          return _Range_3(
            _first_1(_self),
            _last_1(_self),
            _hyphenMinus_2(_second_1(_self), _first_1(_self)),
          );
        }, function () {
          return _error_2(
            _self,
            "@Sequence>>deriveRange: not an arithmetic series",
          );
        });
      });
    });
  },
], [
  ["deriveRangeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJW10KCQl9IHsKCQkJKHNlbGYuc2l6ZSA9IDEpLmlmIHsKCQkJCVtSYW5nZShzZWxmLmZpcnN0LCBzZWxmLmZpcnN0LCAxKV0KCQkJfSB7CgkJCQlsZXQgYW5zd2VyID0gW107CgkJCQlsZXQgc3RhcnQgPSBzZWxmLmZpcnN0OwoJCQkJbGV0IHN0ZXAgPSBzZWxmLnNlY29uZCAtIHNlbGYuZmlyc3Q7CgkJCQkoMSArIDEpLnRvRG8oc2VsZi5zaXplKSB7IDppIHwKCQkJCQkoc2VsZltpXSAtIHNlbGZbaSAtIDFdID0gc3RlcCkuaWZGYWxzZSB7CgkJCQkJCWFuc3dlci5hZGQhKFJhbmdlKHN0YXJ0LCBzZWxmW2kgLSAxXSwgc3RlcCkpOwoJCQkJCQlzdGFydCA6PSBzZWxmW2ldOwoJCQkJCQkoaSA9IHNlbGYuc2l6ZSkuaWYgewoJCQkJCQkJYW5zd2VyLmFkZCEoUmFuZ2Uoc2VsZi5sYXN0LCBzZWxmLmxhc3QsIDEpKTsKCQkJCQkJCXN0YXJ0IDo9IG5pbAoJCQkJCQl9IHsKCQkJCQkJCXN0ZXAgOj0gc2VsZltpICsgMV0gLSBzZWxmW2ldCgkJCQkJCX0KCQkJCQl9CgkJCQl9OwoJCQkJc3RhcnQuaWZOb3ROaWwgewoJCQkJCWFuc3dlci5hZGQhKFJhbmdlKHN0YXJ0LCBzZWxmLmxhc3QsIHN0ZXApKQoJCQkJfTsKCQkJCWFuc3dlcgoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return [];
    }, function () {
      return _if_3(_equalsSign_2(_size_1(_self), 1n), function () {
        return [_Range_3(_first_1(_self), _first_1(_self), 1n)];
      }, function () {
        let _answer = [];
        let _start = _first_1(_self);
        let _step = _hyphenMinus_2(_second_1(_self), _first_1(_self));
        _toDo_3(_plusSign_2(1n, 1n), _size_1(_self), function (_i) {
          return _ifFalse_2(
            _equalsSign_2(
              _hyphenMinus_2(
                _at_2(_self, _i),
                _at_2(_self, _hyphenMinus_2(_i, 1n)),
              ),
              _step,
            ),
            function () {
              _addInPlace_2(
                _answer,
                _Range_3(_start, _at_2(_self, _hyphenMinus_2(_i, 1n)), _step),
              );
              _start = _at_2(_self, _i);
              return _if_3(_equalsSign_2(_i, _size_1(_self)), function () {
                _addInPlace_2(
                  _answer,
                  _Range_3(_last_1(_self), _last_1(_self), 1n),
                );
                return _start = null;
              }, function () {
                return _step = _hyphenMinus_2(
                  _at_2(_self, _plusSign_2(_i, 1n)),
                  _at_2(_self, _i),
                );
              });
            },
          );
        });
        _ifNotNil_2(_start, function () {
          return _addInPlace_2(
            _answer,
            _Range_3(_start, _last_1(_self), _step),
          );
        });
        return _answer;
      });
    });
  },
], [
  ["detectEquispacedTriple"],
  ["self", "aFunction/3"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzMgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLnNpemUuZXF1aXNwYWNlZFRyaXBsZXNEbyB7IDppIDpqIDprIHwKCQkJCWxldCBbcCwgcSwgcl0gPSBzZWxmLmF0QWxsKFtpLCBqLCBrXSk7CgkJCQlhRnVuY3Rpb24ocCwgcSwgcikuaWZUcnVlIHsKCQkJCQlbcCwgcSwgcl0ucmV0dXJuCgkJCQl9CgkJCX07CgkJCW5pbAoJCX0KCX0=",
  function (_self, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aFunction_3",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _equispacedTriplesDo_2(_size_1(_self), function (_i, _j, _k) {
        let __SplVar1 = _assertIsOfSize_2(_atAll_2(_self, [_i, _j, _k]), 3n);
        let _p = _at_2(__SplVar1, 1n);
        let _q = _at_2(__SplVar1, 2n);
        let _r = _at_2(__SplVar1, 3n);
        return _ifTrue_2(_aFunction_3(_p, _q, _r), function () {
          return _return_1([_p, _q, _r]);
        });
      });
      return null;
    });
  },
], [
  ["detectIndex"],
  ["self", "predicate/1"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgfAoJCXNlbGYuZGV0ZWN0SW5kZXhTdGFydGluZ0F0SWZGb3VuZElmTm9uZShwcmVkaWNhdGUvMSwgMSwgMSwgaWRlbnRpdHkvMSwgeyBuaWwgfSkKCX0=",
  function (_self, _predicate_1) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1",
    );

    return _detectIndexStartingAtIfFoundIfNone_6(
      _self,
      _predicate_1,
      1n,
      1n,
      _identity_1,
      function () {
        return null;
      },
    );
  },
], [
  ["detectIndexIfFound"],
  ["self", "predicate/1", "ifFound/1"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgOmlmRm91bmQvMSB8CgkJc2VsZi5kZXRlY3RJbmRleFN0YXJ0aW5nQXRJZkZvdW5kSWZOb25lKHByZWRpY2F0ZS8xLCAxLCAxLCBpZkZvdW5kLzEsIHsgbmlsIH0pCgl9",
  function (_self, _predicate_1, _ifFound_1) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1, _ifFound_1",
    );
    sl.splArityCheck(
      _ifFound_1,
      1,
      "Function definition: _self, _predicate_1, _ifFound_1",
    );

    return _detectIndexStartingAtIfFoundIfNone_6(
      _self,
      _predicate_1,
      1n,
      1n,
      _ifFound_1,
      function () {
        return null;
      },
    );
  },
], [
  ["detectIndexIfFoundIfNone"],
  ["self", "predicate/1", "ifFound/1", "ifNone/0"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgOmlmRm91bmQvMSA6aWZOb25lLzAgfAoJCXNlbGYuZGV0ZWN0SW5kZXhTdGFydGluZ0F0SWZGb3VuZElmTm9uZShwcmVkaWNhdGUvMSwgMSwgMSwgaWZGb3VuZC8xLCBpZk5vbmUvMCkKCX0=",
  function (_self, _predicate_1, _ifFound_1, _ifNone_0) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1, _ifFound_1, _ifNone_0",
    );
    sl.splArityCheck(
      _ifFound_1,
      1,
      "Function definition: _self, _predicate_1, _ifFound_1, _ifNone_0",
    );
    sl.splArityCheck(
      _ifNone_0,
      0,
      "Function definition: _self, _predicate_1, _ifFound_1, _ifNone_0",
    );

    return _detectIndexStartingAtIfFoundIfNone_6(
      _self,
      _predicate_1,
      1n,
      1n,
      _ifFound_1,
      _ifNone_0,
    );
  },
], [
  ["detectIndexStartingAt"],
  ["self", "predicate/1", "startIndex"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgOnN0YXJ0SW5kZXggfAoJCXNlbGYuZGV0ZWN0SW5kZXhTdGFydGluZ0F0SWZGb3VuZElmTm9uZShwcmVkaWNhdGUvMSwgc3RhcnRJbmRleCwgMSwgaWRlbnRpdHkvMSwgeyBuaWwgfSkKCX0=",
  function (_self, _predicate_1, _startIndex) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1, _startIndex",
    );

    return _detectIndexStartingAtIfFoundIfNone_6(
      _self,
      _predicate_1,
      _startIndex,
      1n,
      _identity_1,
      function () {
        return null;
      },
    );
  },
], [
  ["detectIndexStartingAtIfFoundIfNone"],
  ["self", "predicate/1", "startIndex", "step", "ifFound/1", "ifNone/0"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgOnN0YXJ0SW5kZXggOnN0ZXAgOmlmRm91bmQvMSA6aWZOb25lLzAgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlsZXQgZW5kSW5kZXggPSBzdGVwLmlzTmVnYXRpdmUuaWYgeyAxIH0geyBzZWxmLnNpemUgfTsKCQkJc3RhcnRJbmRleC50b0J5RG8oZW5kSW5kZXgsIHN0ZXApIHsgOmluZGV4IHwKCQkJCXByZWRpY2F0ZShzZWxmW2luZGV4XSkuaWZUcnVlIHsKCQkJCQlpZkZvdW5kKGluZGV4KS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJaWZOb25lKCkKCQl9Cgl9",
  function (_self, _predicate_1, _startIndex, _step, _ifFound_1, _ifNone_0) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1, _startIndex, _step, _ifFound_1, _ifNone_0",
    );
    sl.splArityCheck(
      _ifFound_1,
      1,
      "Function definition: _self, _predicate_1, _startIndex, _step, _ifFound_1, _ifNone_0",
    );
    sl.splArityCheck(
      _ifNone_0,
      0,
      "Function definition: _self, _predicate_1, _startIndex, _step, _ifFound_1, _ifNone_0",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _endIndex = _if_3(_isNegative_1(_step), function () {
        return 1n;
      }, function () {
        return _size_1(_self);
      });
      _toByDo_4(_startIndex, _endIndex, _step, function (_index) {
        return _ifTrue_2(_predicate_1(_at_2(_self, _index)), function () {
          return _return_1(_ifFound_1(_index));
        });
      });
      return _ifNone_0();
    });
  },
], [
  ["detectIndices"],
  ["self", "predicate/1"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxLnRvRG8oc2VsZi5zaXplKSB7IDppIHwKCQkJcHJlZGljYXRlKHNlbGYuYXQoaSkpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShpKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _predicate_1) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1",
    );

    let _answer = [];
    _toDo_3(1n, _size_1(_self), function (_i) {
      return _ifTrue_2(_predicate_1(_at_2(_self, _i)), function () {
        return _addInPlace_2(_answer, _i);
      });
    });
    return _answer;
  },
], [
  ["detectLast"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGV0ZWN0TGFzdElmRm91bmRJZk5vbmUoYUZ1bmN0aW9uLzEsIGlkZW50aXR5LzEpIHsKCQkJc2VsZi5lcnJvcignZGV0ZWN0TGFzdCcpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _detectLastIfFoundIfNone_4(
      _self,
      _aFunction_1,
      _identity_1,
      function () {
        return _error_2(_self, "detectLast");
      },
    );
  },
], [
  ["detectLastIfFoundIfNone"],
  ["self", "aFunction/1", "foundFunction/1", "exceptionFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmZvdW5kRnVuY3Rpb24vMSA6ZXhjZXB0aW9uRnVuY3Rpb24vMCB8CgkJc2VsZi5kZXRlY3RJZkZvdW5kSWZOb25lVXNpbmcoYUZ1bmN0aW9uLzEsIGZvdW5kRnVuY3Rpb24vMSwgZXhjZXB0aW9uRnVuY3Rpb24vMCwgcmV2ZXJzZURvLzIpCgl9",
  function (_self, _aFunction_1, _foundFunction_1, _exceptionFunction_0) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0",
    );
    sl.splArityCheck(
      _foundFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0",
    );
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0",
    );

    return _detectIfFoundIfNoneUsing_5(
      _self,
      _aFunction_1,
      _foundFunction_1,
      _exceptionFunction_0,
      _reverseDo_2,
    );
  },
], [
  ["detectLastIndex"],
  ["self", "predicate/1"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgfAoJCXNlbGYuZGV0ZWN0SW5kZXhTdGFydGluZ0F0SWZGb3VuZElmTm9uZShwcmVkaWNhdGUvMSwgc2VsZi5zaXplLCAtMSwgaWRlbnRpdHkvMSwgeyBuaWwgfSkKCX0=",
  function (_self, _predicate_1) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1",
    );

    return _detectIndexStartingAtIfFoundIfNone_6(
      _self,
      _predicate_1,
      _size_1(_self),
      -1n,
      _identity_1,
      function () {
        return null;
      },
    );
  },
], [
  ["detectStartingAt"],
  ["self", "predicate/1", "startIndex"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgOnN0YXJ0SW5kZXggfAoJCXNlbGYuZGV0ZWN0U3RhcnRpbmdBdElmRm91bmRJZk5vbmUocHJlZGljYXRlLzEsIHN0YXJ0SW5kZXgpIHsgOml0ZW0gfAoJCQlpdGVtCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BTZXF1ZW5jZT4+ZGV0ZWN0U3RhcnRpbmdBdDogbm8gc3VjaCBpdGVtJykKCQl9Cgl9",
  function (_self, _predicate_1, _startIndex) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1, _startIndex",
    );

    return _detectStartingAtIfFoundIfNone_5(
      _self,
      _predicate_1,
      _startIndex,
      function (_item) {
        return _item;
      },
      function () {
        return _error_2(_self, "@Sequence>>detectStartingAt: no such item");
      },
    );
  },
], [
  ["detectStartingAtIfFoundIfNone"],
  ["self", "predicate/1", "startIndex", "ifFound/1", "ifNone/0"],
  "eyA6c2VsZiA6cHJlZGljYXRlLzEgOnN0YXJ0SW5kZXggOmlmRm91bmQvMSA6aWZOb25lLzAgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzdGFydEluZGV4LnRvRG8oc2VsZi5zaXplKSB7IDppbmRleCB8CgkJCQlsZXQgaXRlbSA9IHNlbGZbaW5kZXhdOwoJCQkJcHJlZGljYXRlKGl0ZW0pLmlmVHJ1ZSB7CgkJCQkJaWZGb3VuZChpdGVtKS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJaWZOb25lKCkKCQl9Cgl9",
  function (_self, _predicate_1, _startIndex, _ifFound_1, _ifNone_0) {
    sl.splArityCheck(
      _predicate_1,
      1,
      "Function definition: _self, _predicate_1, _startIndex, _ifFound_1, _ifNone_0",
    );
    sl.splArityCheck(
      _ifFound_1,
      1,
      "Function definition: _self, _predicate_1, _startIndex, _ifFound_1, _ifNone_0",
    );
    sl.splArityCheck(
      _ifNone_0,
      0,
      "Function definition: _self, _predicate_1, _startIndex, _ifFound_1, _ifNone_0",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(_startIndex, _size_1(_self), function (_index) {
        let _item = _at_2(_self, _index);
        return _ifTrue_2(_predicate_1(_item), function () {
          return _return_1(_ifFound_1(_item));
        });
      });
      return _ifNone_0();
    });
  },
], [
  ["differenceTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50b0NvbGxlY3Qoc2VsZi5zaXplIC0gMSkgeyA6biB8CgkJCXNlbGYuZGlmZmVyZW5jZXMobikKCQl9Cgl9",
  function (_self) {
    return _toCollect_3(1n, _hyphenMinus_2(_size_1(_self), 1n), function (_n) {
      return _differences_2(_self, _n);
    });
  },
], [
  ["differences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJ0aXRpb25Db2xsZWN0KDIsIDEpIHsgOmVhY2ggfAoJCQllYWNoWzJdIC0gZWFjaFsxXQoJCX0KCX0=",
  function (_self) {
    return _partitionCollect_4(_self, 2n, 1n, function (_each) {
      return _hyphenMinus_2(_at_2(_each, 2n), _at_2(_each, 1n));
    });
  },
], [
  ["differences"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgbmV4dERpZmZlcmVuY2VzID0gc2VsZi5kaWZmZXJlbmNlczsKCQkoYW5JbnRlZ2VyID4gMSkuaWYgewoJCQluZXh0RGlmZmVyZW5jZXMuZGlmZmVyZW5jZXMoYW5JbnRlZ2VyIC0gMSkKCQl9IHsKCQkJbmV4dERpZmZlcmVuY2VzCgkJfQoJfQ==",
  function (_self, _anInteger) {
    let _nextDifferences = _differences_1(_self);
    return _if_3(_greaterThanSign_2(_anInteger, 1n), function () {
      return _differences_2(_nextDifferences, _hyphenMinus_2(_anInteger, 1n));
    }, function () {
      return _nextDifferences;
    });
  },
], [
  ["differencesBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuYWRqYWNlbnRQYWlyc0NvbGxlY3QgeyA6aSA6aiB8CgkJCWFGdW5jdGlvbihqLCBpKQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _adjacentPairsCollect_2(_self, function (_i, _j) {
      return _aFunction_2(_j, _i);
    });
  },
], [
  ["discreteLaplacian"],
  ["y", "h"],
  "eyA6eSA6aCB8CgkJbGV0IGEgPSB5LmRpZmZlcmVuY2VzKDIpOwoJCWxldCBuID0gYS5zaXplOwoJCWxldCBsaHMgPSBhWzFdICsgKGFbMV0gLSBhWzJdKTsKCQlsZXQgcmhzID0gYVtuXSArIChhW25dIC0gYVtuIC0gMV0pOwoJCWEuYWRkRmlyc3QhKGxocyk7CgkJYS5hZGRMYXN0IShyaHMpOwoJCWEgLyAoNCAqIGguc3F1YXJlKQoJfQ==",
  function (_y, _h) {
    let _a = _differences_2(_y, 2n);
    let _n = _size_1(_a);
    let _lhs = _plusSign_2(
      _at_2(_a, 1n),
      _hyphenMinus_2(_at_2(_a, 1n), _at_2(_a, 2n)),
    );
    let _rhs = _plusSign_2(
      _at_2(_a, _n),
      _hyphenMinus_2(_at_2(_a, _n), _at_2(_a, _hyphenMinus_2(_n, 1n))),
    );
    _addFirstInPlace_2(_a, _lhs);
    _addLastInPlace_2(_a, _rhs);
    return _solidus_2(_a, _asterisk_2(4n, _square_1(_h)));
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJYUZ1bmN0aW9uKHNlbGZbaW5kZXhdKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _indicesDo_2(_self, function (_index) {
      return _aFunction_1(_at_2(_self, _index));
    });
  },
], [
  ["doSeparatedBy"],
  ["self", "elementFunction/1", "separatorFunction/0"],
  "eyA6c2VsZiA6ZWxlbWVudEZ1bmN0aW9uLzEgOnNlcGFyYXRvckZ1bmN0aW9uLzAgfAoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJKGluZGV4ID0gMSkuaWZGYWxzZSB7CgkJCQlzZXBhcmF0b3JGdW5jdGlvbigpCgkJCX07CgkJCWVsZW1lbnRGdW5jdGlvbihzZWxmW2luZGV4XSkKCQl9Cgl9",
  function (_self, _elementFunction_1, _separatorFunction_0) {
    sl.splArityCheck(
      _elementFunction_1,
      1,
      "Function definition: _self, _elementFunction_1, _separatorFunction_0",
    );
    sl.splArityCheck(
      _separatorFunction_0,
      0,
      "Function definition: _self, _elementFunction_1, _separatorFunction_0",
    );

    return _indicesDo_2(_self, function (_index) {
      _ifFalse_2(_equalsSign_2(_index, 1n), function () {
        return _separatorFunction_0();
      });
      return _elementFunction_1(_at_2(_self, _index));
    });
  },
], [
  ["doWithout"],
  ["self", "aFunction/1", "anItem"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFuSXRlbSB8CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQkoYW5JdGVtID0gc2VsZltpbmRleF0pLmlmRmFsc2UgewoJCQkJYUZ1bmN0aW9uKHNlbGZbaW5kZXhdKQoJCQl9CgkJfQoJfQ==",
  function (_self, _aFunction_1, _anItem) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _anItem",
    );

    return _indicesDo_2(_self, function (_index) {
      return _ifFalse_2(
        _equalsSign_2(_anItem, _at_2(_self, _index)),
        function () {
          return _aFunction_1(_at_2(_self, _index));
        },
      );
    });
  },
], [
  ["dotProduct"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmICouZSBhTGlzdCkuc3VtCgl9",
  function (_self, _aList) {
    return _sum_1(_binaryApply_3(_e_1(_asterisk_2), _self, _aList));
  },
], [
  ["drop"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCShjb3VudC5hYnMgPj0gc2VsZi5zaXplKS5pZiB7CgkJCXNlbGYuZW1wdHkKCQl9IHsKCQkJKGNvdW50IDwgMCkuaWYgewoJCQkJc2VsZi5kcm9wTGFzdChjb3VudC5uZWdhdGUpCgkJCX0gewoJCQkJc2VsZi5kcm9wRmlyc3QoY291bnQpCgkJCX0KCQl9Cgl9",
  function (_self, _count) {
    return _if_3(
      _greaterThanSignEqualsSign_2(_abs_1(_count), _size_1(_self)),
      function () {
        return _empty_1(_self);
      },
      function () {
        return _if_3(_lessThanSign_2(_count, 0n), function () {
          return _dropLast_2(_self, _negate_1(_count));
        }, function () {
          return _dropFirst_2(_self, _count);
        });
      },
    );
  },
], [
  ["drop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kcm9wKDFMKQoJfQ==",
  function (_self) {
    return _drop_2(_self, 1n);
  },
], [
  ["dropFirst", "allButFirst"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCXNlbGYuY29weUZyb21UbygKCQkJY291bnQgKyAxTCwKCQkJc2VsZi5zaXplCgkJKQoJfQ==",
  function (_self, _count) {
    return _copyFromTo_3(_self, _plusSign_2(_count, 1n), _size_1(_self));
  },
], [
  ["dropFirst", "allButFirst"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kcm9wRmlyc3QoMUwpCgl9",
  function (_self) {
    return _dropFirst_2(_self, 1n);
  },
], [
  ["dropLast", "allButLast"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCXNlbGYuY29weUZyb21UbygKCQkJMUwsCgkJCXNlbGYuc2l6ZSAtIGNvdW50CgkJKQoJfQ==",
  function (_self, _count) {
    return _copyFromTo_3(_self, 1n, _hyphenMinus_2(_size_1(_self), _count));
  },
], [
  ["dropLast", "allButLast"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kcm9wTGFzdCgxTCkKCX0=",
  function (_self) {
    return _dropLast_2(_self, 1n);
  },
], [
  ["dropWhile"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGV0ZWN0SW5kZXhJZkZvdW5kSWZOb25lIHsgOmVhY2ggfAoJCQllYWNoLmFGdW5jdGlvbi5ub3QKCQl9IHsgOmkgfAoJCQlzZWxmLmNvcHlGcm9tVG8oaSwgc2VsZi5zaXplKQoJCX0gewoJCQlzZWxmLm5ldwoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _detectIndexIfFoundIfNone_4(_self, function (_each) {
      return _not_1(_aFunction_1(_each));
    }, function (_i) {
      return _copyFromTo_3(_self, _i, _size_1(_self));
    }, function () {
      return _new_1(_self);
    });
  },
], [
  ["duplicateEach"],
  ["self", "repeats"],
  "eyA6c2VsZiA6cmVwZWF0cyB8CgkJcmVwZWF0cy5pc0xpc3QuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ2R1cGxpY2F0ZUVhY2g6IHJlcGVhdHMgbm90IGxpc3QnKQoJCX07CgkJc2VsZi5yZXBsaWNhdGUoCgkJCXJlY3ljbGUocmVwZWF0cywgW3NlbGYuc2l6ZV0pCgkJKQoJfQ==",
  function (_self, _repeats) {
    _ifFalse_2(_isList_1(_repeats), function () {
      return _error_2(_self, "duplicateEach: repeats not list");
    });
    return _replicate_2(_self, _recycle_2(_repeats, [_size_1(_self)]));
  },
], [
  ["duplicateFreePrefix"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgc2VlbiA9IFNldChbXSwgY29tcGFyYXRvci8yKTsKCQlzZWxmLnRha2VXaGlsZSB7IDp4IHwKCQkJc2Vlbi5pbmNsdWRlcyh4KS5pZiB7CgkJCQlmYWxzZQoJCQl9IHsKCQkJCXNlZW4uaW5jbHVkZSEoeCk7CgkJCQl0cnVlCgkJCX0KCQl9Cgl9",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    let _seen = _Set_2([], _comparator_2);
    return _takeWhile_2(_self, function (_x) {
      return _if_3(_includes_2(_seen, _x), function () {
        return false;
      }, function () {
        _includeInPlace_2(_seen, _x);
        return true;
      });
    });
  },
], [["empty"], ["self"], "eyA6c2VsZiB8CgkJc2VsZi5uZXcKCX0=", function (_self) {
  return _new_1(_self);
}], [
  ["endsWith"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWFMaXN0LmlzU2VxdWVuY2UuaWYgewoJCQlsZXQgc2VxdWVuY2VTaXplID0gYUxpc3Quc2l6ZTsKCQkJbGV0IG9mZnNldCA9IHNlbGYuc2l6ZSAtIHNlcXVlbmNlU2l6ZTsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQkob2Zmc2V0IDwgMCkuaWZUcnVlIHsKCQkJCQlmYWxzZS5yZXR1cm4KCQkJCX07CgkJCQkxLnRvRG8oc2VxdWVuY2VTaXplKSB7IDppbmRleCB8CgkJCQkJKGFMaXN0W2luZGV4XSA9IHNlbGZbaW5kZXggKyBvZmZzZXRdKS5pZkZhbHNlIHsKCQkJCQkJZmFsc2UucmV0dXJuCgkJCQkJfQoJCQkJfTsKCQkJCXRydWUKCQkJfQoJCX0gewoJCQlzZWxmLmVycm9yKCdAU2VxdWVuY2U+PmVuZHNXaXRoOiBub3QgYSBzZXF1ZW5jZScpCgkJfQoJfQ==",
  function (_self, _aList) {
    return _if_3(_isSequence_1(_aList), function () {
      let _sequenceSize = _size_1(_aList);
      let _offset = _hyphenMinus_2(_size_1(_self), _sequenceSize);
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _ifTrue_2(_lessThanSign_2(_offset, 0n), function () {
          return _return_1(false);
        });
        _toDo_3(1n, _sequenceSize, function (_index) {
          return _ifFalse_2(
            _equalsSign_2(
              _at_2(_aList, _index),
              _at_2(_self, _plusSign_2(_index, _offset)),
            ),
            function () {
              return _return_1(false);
            },
          );
        });
        return true;
      });
    }, function () {
      return _error_2(_self, "@Sequence>>endsWith: not a sequence");
    });
  },
], [
  ["endsWithAny"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmFueVNhdGlzZnkgeyA6c3VmZml4IHwKCQkJc2VsZi5lbmRzV2l0aChzdWZmaXgpCgkJfQoJfQ==",
  function (_self, _aCollection) {
    return _anySatisfy_2(_aCollection, function (_suffix) {
      return _endsWith_2(_self, _suffix);
    });
  },
], [
  ["enumerate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aXRoSW5kZXhDb2xsZWN0IHsgOnggOmkgfAoJCQlbaSwgeF0KCQl9Cgl9",
  function (_self) {
    return _withIndexCollect_2(_self, function (_x, _i) {
      return [_i, _x];
    });
  },
], [
  ["equispacedTriples"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuc2l6ZS5lcXVpc3BhY2VkVHJpcGxlc0RvIHsgOmkgOmogOmsgfAoJCQlhbnN3ZXIuYWRkIShzZWxmLmF0QWxsKFtpLCBqLCBrXSkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = [];
    _equispacedTriplesDo_2(_size_1(_self), function (_i, _j, _k) {
      return _addInPlace_2(_answer, _atAll_2(_self, [_i, _j, _k]));
    });
    return _answer;
  },
], [
  ["eulerMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjYSwgY2IsIGNjXSA9IHNlbGYuY29zOwoJCWxldCBbc2EsIHNiLCBzY10gPSBzZWxmLnNpbjsKCQlbCgkJCVsoY2EgKiBjYiAqIGNjKSAtIChzYSAqIHNjKSwgMCAtIChjYyAqIHNhKSAgLSAoY2EgKiBjYiAqIHNjKSwgY2EgKiBzYl0sCgkJCVsoY2IgKiBjYyAqIHNhKSArIChjYSAqIHNjKSwgKGNhICogY2MpIC0gKGNiICogc2EgKiBzYyksIHNhICogc2JdLAoJCQlbMCAtIChjYyAqIHNiKSwgc2IgKiBzYywgY2JdCgkJXQoJfQ==",
  function (_self) {
    let __SplVar2 = _assertIsOfSize_2(_cos_1(_self), 3n);
    let _ca = _at_2(__SplVar2, 1n);
    let _cb = _at_2(__SplVar2, 2n);
    let _cc = _at_2(__SplVar2, 3n);
    let __SplVar3 = _assertIsOfSize_2(_sin_1(_self), 3n);
    let _sa = _at_2(__SplVar3, 1n);
    let _sb = _at_2(__SplVar3, 2n);
    let _sc = _at_2(__SplVar3, 3n);
    return [[
      _hyphenMinus_2(
        _asterisk_2(_asterisk_2(_ca, _cb), _cc),
        _asterisk_2(_sa, _sc),
      ),
      _hyphenMinus_2(
        _hyphenMinus_2(0n, _asterisk_2(_cc, _sa)),
        _asterisk_2(_asterisk_2(_ca, _cb), _sc),
      ),
      _asterisk_2(_ca, _sb),
    ], [
      _plusSign_2(
        _asterisk_2(_asterisk_2(_cb, _cc), _sa),
        _asterisk_2(_ca, _sc),
      ),
      _hyphenMinus_2(
        _asterisk_2(_ca, _cc),
        _asterisk_2(_asterisk_2(_cb, _sa), _sc),
      ),
      _asterisk_2(_sa, _sb),
    ], [_hyphenMinus_2(0n, _asterisk_2(_cc, _sb)), _asterisk_2(_sb, _sc), _cb]];
  },
], [
  ["evaluatingAnd", "ampersandAmpersand"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYud2l0aENvbGxlY3Qob3RoZXIsICYmKQoJfQ==",
  function (_self, _other) {
    return _withCollect_3(_self, _other, _ampersandAmpersand_2);
  },
], [
  ["evaluatingOr", "verticalLineVerticalLine"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYud2l0aENvbGxlY3Qob3RoZXIsIHx8KQoJfQ==",
  function (_self, _other) {
    return _withCollect_3(_self, _other, _verticalLineVerticalLine_2);
  },
], [
  ["exponentialMovingAverage"],
  ["xList", "lambda", "y0"],
  "eyA6eExpc3QgOmxhbWJkYSA6eTAgfAoJCWxldCBvbmVNaW51c0xhbWJkYSA9IDEuMCAtIGxhbWJkYTsKCQlsZXQgeUxpc3QgPSBbeTBdOwoJCXhMaXN0LmRvIHsgOnggfAoJCQl5MCA6PSAobGFtYmRhICogeCkgKyAob25lTWludXNMYW1iZGEgKiB5MCk7CgkJCXlMaXN0LmFkZCEoeTApCgkJfTsKCQl5TGlzdAoJfQ==",
  function (_xList, _lambda, _y0) {
    let _oneMinusLambda = _hyphenMinus_2(1.0, _lambda);
    let _yList = [_y0];
    _do_2(_xList, function (_x) {
      _y0 = _plusSign_2(
        _asterisk_2(_lambda, _x),
        _asterisk_2(_oneMinusLambda, _y0),
      );
      return _addInPlace_2(_yList, _y0);
    });
    return _yList;
  },
], [
  ["exponentialMovingAverage"],
  ["xList", "alpha"],
  "eyA6eExpc3QgOmFscGhhIHwKCQlsZXQgbiA9IHhMaXN0LnNpemU7CgkJbGV0IHkgPSB4TGlzdFsxTF07CgkJbGV0IHlMaXN0ID0gTGlzdChuLCBuaWwpOwoJCXlMaXN0WzFMXSA6PSB5OwoJCTJMLnRvRG8obikgeyA6aSB8CgkJCXkgOj0geSArIChhbHBoYSAqICh4TGlzdFtpXSAtIHkpKTsKCQkJeUxpc3RbaV0gOj0geQoJCX07CgkJeUxpc3QKCX0=",
  function (_xList, _alpha) {
    let _n = _size_1(_xList);
    let _y = _at_2(_xList, 1n);
    let _yList = _List_2(_n, null);
    _putInPlace_3(_yList, 1n, _y);
    _toDo_3(2n, _n, function (_i) {
      _y = _plusSign_2(
        _y,
        _asterisk_2(_alpha, _hyphenMinus_2(_at_2(_xList, _i), _y)),
      );
      return _putInPlace_3(_yList, _i, _y);
    });
    return _yList;
  },
], [
  ["extract"],
  ["self", "positionList"],
  "eyA6c2VsZiA6cG9zaXRpb25MaXN0IHwKCQlwb3NpdGlvbkxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJc2VsZi5wYXJ0KGVhY2gpCgkJfQoJfQ==",
  function (_self, _positionList) {
    return _collect_2(_positionList, function (_each) {
      return _part_2(_self, _each);
    });
  },
], [
  ["fastWalshHadamardTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSAxOwoJCWxldCBrID0gc2VsZi5zaXplOwoJCWsuaXNQb3dlck9mVHdvLmlmRmFsc2UgewoJCQlzZWxmLmFkZEFsbCEoTGlzdChrLm5leHRQb3dlck9mVHdvIC0gaywgMCkpOwoJCQlrIDo9IHNlbGYuc2l6ZQoJCX07CgkJewoJCQloIDwgawoJCX0ud2hpbGVUcnVlIHsKCQkJMS50b0J5RG8oaywgaCAqIDIpIHsgOmkgfAoJCQkJaS50b0RvKGkgKyBoIC0gMSkgeyA6aiB8CgkJCQkJbGV0IHggPSBzZWxmW2pdOwoJCQkJCWxldCB5ID0gc2VsZltqICsgaF07CgkJCQkJc2VsZltqXSA6PSB4ICsgeTsKCQkJCQlzZWxmW2ogKyBoXSA6PSB4IC0geQoJCQkJfQoJCQl9OwoJCQloIDo9IGggKiAyCgkJfTsKCQlzZWxmCgl9",
  function (_self) {
    let _h = 1n;
    let _k = _size_1(_self);
    _ifFalse_2(_isPowerOfTwo_1(_k), function () {
      _addAllInPlace_2(
        _self,
        _List_2(_hyphenMinus_2(_nextPowerOfTwo_1(_k), _k), 0n),
      );
      return _k = _size_1(_self);
    });
    _whileTrue_2(function () {
      return _lessThanSign_2(_h, _k);
    }, function () {
      _toByDo_4(1n, _k, _asterisk_2(_h, 2n), function (_i) {
        return _toDo_3(
          _i,
          _hyphenMinus_2(_plusSign_2(_i, _h), 1n),
          function (_j) {
            let _x = _at_2(_self, _j);
            let _y = _at_2(_self, _plusSign_2(_j, _h));
            _putInPlace_3(_self, _j, _plusSign_2(_x, _y));
            return _putInPlace_3(
              _self,
              _plusSign_2(_j, _h),
              _hyphenMinus_2(_x, _y),
            );
          },
        );
      });
      return _h = _asterisk_2(_h, 2n);
    });
    return _self;
  },
], [
  ["fillFromWithInPlace"],
  ["self", "aCollection", "aFunction/1"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8xIHwKCQlsZXQgaW5kZXggPSAxTDsKCQlhQ29sbGVjdGlvbi5kbyB7IDplYWNoIHwKCQkJc2VsZltpbmRleF0gOj0gYUZ1bmN0aW9uKGVhY2gpOwoJCQlpbmRleCA6PSBpbmRleCArIDFMCgkJfTsKCQlzZWxmCgl9",
  function (_self, _aCollection, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aCollection, _aFunction_1",
    );

    let _index = 1n;
    _do_2(_aCollection, function (_each) {
      _putInPlace_3(_self, _index, _aFunction_1(_each));
      return _index = _plusSign_2(_index, 1n);
    });
    return _self;
  },
], [
  ["findBinary"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZmluZEJpbmFyeURvSWZOb25lKGFGdW5jdGlvbi8xKSB7IDpmb3VuZCB8CgkJCWZvdW5kCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BTZXF1ZW5jZT4+ZmluZEJpbmFyeTogbm90IGZvdW5kJykKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _findBinaryDoIfNone_4(_self, _aFunction_1, function (_found) {
      return _found;
    }, function () {
      return _error_2(_self, "@Sequence>>findBinary: not found");
    });
  },
], [
  ["findBinaryDoIfNone"],
  ["self", "aFunction/1", "actionFunction/1", "exceptionFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFjdGlvbkZ1bmN0aW9uLzEgOmV4Y2VwdGlvbkZ1bmN0aW9uIHwKCQlzZWxmLmZpbmRCaW5hcnlJbmRleERvSWZOb25lKGFGdW5jdGlvbi8xKSB7IDpmb3VuZEluZGV4IHwKCQkJYWN0aW9uRnVuY3Rpb24oc2VsZltmb3VuZEluZGV4XSkKCQl9IHsgOnByZXZpb3VzSW5kZXggOm5leHRJbmRleCB8CgkJCWV4Y2VwdGlvbkZ1bmN0aW9uLmN1bGwoCgkJCQkocHJldmlvdXNJbmRleCA+IDBMKS5pZlRydWUgeyBzZWxmW3ByZXZpb3VzSW5kZXhdIH0sCgkJCQkobmV4dEluZGV4IDw9IHNlbGYuc2l6ZSkuaWZUcnVlIHsgc2VsZltuZXh0SW5kZXhdIH0KCQkJKQoJCX0KCX0=",
  function (_self, _aFunction_1, _actionFunction_1, _exceptionFunction) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _actionFunction_1, _exceptionFunction",
    );
    sl.splArityCheck(
      _actionFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _actionFunction_1, _exceptionFunction",
    );

    return _findBinaryIndexDoIfNone_4(
      _self,
      _aFunction_1,
      function (_foundIndex) {
        return _actionFunction_1(_at_2(_self, _foundIndex));
      },
      function (_previousIndex, _nextIndex) {
        return _cull_3(
          _exceptionFunction,
          _ifTrue_2(_greaterThanSign_2(_previousIndex, 0n), function () {
            return _at_2(_self, _previousIndex);
          }),
          _ifTrue_2(
            _lessThanSignEqualsSign_2(_nextIndex, _size_1(_self)),
            function () {
              return _at_2(_self, _nextIndex);
            },
          ),
        );
      },
    );
  },
], [
  ["findBinaryIfNone"],
  ["self", "aFunction/1", "exceptionFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmV4Y2VwdGlvbkZ1bmN0aW9uIHwKCQlzZWxmLmZpbmRCaW5hcnlEb0lmTm9uZShhRnVuY3Rpb24vMSwgeyA6Zm91bmQgfCBmb3VuZCB9LCBleGNlcHRpb25GdW5jdGlvbikKCX0=",
  function (_self, _aFunction_1, _exceptionFunction) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _exceptionFunction",
    );

    return _findBinaryDoIfNone_4(_self, _aFunction_1, function (_found) {
      return _found;
    }, _exceptionFunction);
  },
], [
  ["findBinaryIndex"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZmluZEJpbmFyeUluZGV4RG9JZk5vbmUoYUZ1bmN0aW9uLzEpIHsgOmZvdW5kIHwKCQkJZm91bmQKCQl9IHsKCQkJc2VsZi5lcnJvcignQFNlcXVlbmNlPj5maW5kQmluYXJ5SW5kZXg6IG5vdCBmb3VuZCcpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _findBinaryIndexDoIfNone_4(_self, _aFunction_1, function (_found) {
      return _found;
    }, function () {
      return _error_2(_self, "@Sequence>>findBinaryIndex: not found");
    });
  },
], [
  ["findBinaryIndexDoIfNone"],
  ["self", "aFunction/1", "actionFunction/1", "exceptionFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFjdGlvbkZ1bmN0aW9uLzEgOmV4Y2VwdGlvbkZ1bmN0aW9uIHwKCQlsZXQgbG93ID0gMTsKCQlsZXQgaGlnaCA9IHNlbGYuc2l6ZTsKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJewoJCQkJaGlnaCA8IGxvdwoJCQl9LndoaWxlRmFsc2UgewoJCQkJbGV0IGluZGV4ID0gaGlnaCArIGxvdyAvLyAyOwoJCQkJbGV0IHRlc3QgPSBhRnVuY3Rpb24oc2VsZltpbmRleF0pOwoJCQkJKHRlc3QgPCAwKS5pZiB7CgkJCQkJaGlnaCA6PSBpbmRleCAtIDEKCQkJCX0gewoJCQkJCSgwIDwgdGVzdCkuaWYgewoJCQkJCQlsb3cgOj0gaW5kZXggKyAxCgkJCQkJfSB7CgkJCQkJCWFjdGlvbkZ1bmN0aW9uKGluZGV4KS5yZXR1cm4KCQkJCQl9CgkJCQl9CgkJCX07CgkJCWV4Y2VwdGlvbkZ1bmN0aW9uLmN1bGwoaGlnaCwgbG93KQoJCX0KCX0=",
  function (_self, _aFunction_1, _actionFunction_1, _exceptionFunction) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _actionFunction_1, _exceptionFunction",
    );
    sl.splArityCheck(
      _actionFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _actionFunction_1, _exceptionFunction",
    );

    let _low = 1n;
    let _high = _size_1(_self);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _whileFalse_2(function () {
        return _lessThanSign_2(_high, _low);
      }, function () {
        let _index = _solidusSolidus_2(_plusSign_2(_high, _low), 2n);
        let _test = _aFunction_1(_at_2(_self, _index));
        return _if_3(_lessThanSign_2(_test, 0n), function () {
          return _high = _hyphenMinus_2(_index, 1n);
        }, function () {
          return _if_3(_lessThanSign_2(0n, _test), function () {
            return _low = _plusSign_2(_index, 1n);
          }, function () {
            return _return_1(_actionFunction_1(_index));
          });
        });
      });
      return _cull_3(_exceptionFunction, _high, _low);
    });
  },
], [
  ["findBinaryIndexIfNone"],
  ["self", "aFunction/1", "exceptionFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmV4Y2VwdGlvbkZ1bmN0aW9uIHwKCQlzZWxmLmZpbmRCaW5hcnlJbmRleERvSWZOb25lKGFGdW5jdGlvbi8xLCB7IDpmb3VuZCB8IGZvdW5kIH0sIGV4Y2VwdGlvbkZ1bmN0aW9uKQoJfQ==",
  function (_self, _aFunction_1, _exceptionFunction) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _exceptionFunction",
    );

    return _findBinaryIndexDoIfNone_4(_self, _aFunction_1, function (_found) {
      return _found;
    }, _exceptionFunction);
  },
], [
  ["findLast"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBpbmRleCA9IHNlbGYuc2l6ZSArIDE7CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXsKCQkJCShpbmRleCA6PSBpbmRleCAtIDEpID49IDEKCQkJfS53aGlsZVRydWUgewoJCQkJYUZ1bmN0aW9uKHNlbGZbaW5kZXhdKS5pZlRydWUgewoJCQkJCWluZGV4LnJldHVybgoJCQkJfQoJCQl9OwoJCQkwCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _index = _plusSign_2(_size_1(_self), 1n);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _whileTrue_2(function () {
        return _greaterThanSignEqualsSign_2(
          _index = _hyphenMinus_2(_index, 1n),
          1n,
        );
      }, function () {
        return _ifTrue_2(_aFunction_1(_at_2(_self, _index)), function () {
          return _return_1(_index);
        });
      });
      return 0n;
    });
  },
], [
  ["findRotation"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJbGV0IG4gPSBwLnNpemU7CgkJbGV0IG0gPSBxLnNpemU7CgkJKG4gPSBtKS5pZiB7CgkJCShwID0gcSkuaWYgewoJCQkJMAoJCQl9IHsKCQkJCVJhbmdlKDEsIG4gLSAxKS5kZXRlY3RJZk5vbmUgeyA6aSB8CgkJCQkJcC5yb3RhdGVMZWZ0KGkpID0gcQoJCQkJfSB7CgkJCQkJbmlsCgkJCQl9CgkJCX0KCQl9IHsKCQkJbmlsCgkJfQoJfQ==",
  function (_p, _q) {
    let _n = _size_1(_p);
    let _m = _size_1(_q);
    return _if_3(_equalsSign_2(_n, _m), function () {
      return _if_3(_equalsSign_2(_p, _q), function () {
        return 0n;
      }, function () {
        return _detectIfNone_3(
          _Range_2(1n, _hyphenMinus_2(_n, 1n)),
          function (_i) {
            return _equalsSign_2(_rotateLeft_2(_p, _i), _q);
          },
          function () {
            return null;
          },
        );
      });
    }, function () {
      return null;
    });
  },
], [
  ["first"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdCgxTCkKCX0=",
  function (_self) {
    return _at_2(_self, 1n);
  },
], [
  ["first"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3B5RnJvbVRvKDFMLCBuKQoJfQ==",
  function (_self, _n) {
    return _copyFromTo_3(_self, 1n, _n);
  },
], [
  ["first"],
  ["self", "n", "zero"],
  "eyA6c2VsZiA6biA6emVybyB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKGsgPj0gbikuaWYgewoJCQlzZWxmLmNvcHlGcm9tVG8oMUwsIG4pCgkJfSB7CgkJCXNlbGYgKysgTGlzdChuIC0gaywgemVybykKCQl9Cgl9",
  function (_self, _n, _zero) {
    let _k = _size_1(_self);
    return _if_3(_greaterThanSignEqualsSign_2(_k, _n), function () {
      return _copyFromTo_3(_self, 1n, _n);
    }, function () {
      return _plusSignPlusSign_2(_self, _List_2(_hyphenMinus_2(_n, _k), _zero));
    });
  },
], [
  ["firstHalf"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdChzZWxmLnNpemUgLy8gMikKCX0=",
  function (_self) {
    return _first_2(_self, _solidusSolidus_2(_size_1(_self), 2n));
  },
], [
  ["flatten"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbGF0dGVuVG8oSW5maW5pdHkpCgl9",
  function (_self) {
    return _flattenTo_2(_self, Infinity);
  },
], [
  ["flatten"],
  ["self", "depth"],
  "eyA6c2VsZiA6ZGVwdGggfAoJCXNlbGYuZmxhdHRlblRvKGRlcHRoKQoJfQ==",
  function (_self, _depth) {
    return _flattenTo_2(_self, _depth);
  },
], [
  ["flattenTo"],
  ["self", "depth"],
  "eyA6c2VsZiA6ZGVwdGggfAoJCShkZXB0aCA8PSAwKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJZWFjaC5pc0NvbGxlY3Rpb24uaWYgewoJCQkJCWFuc3dlci5hZGRBbGwhKGVhY2guZmxhdHRlblRvKGRlcHRoIC0gMSkpCgkJCQl9IHsKCQkJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_self, _depth) {
    return _if_3(_lessThanSignEqualsSign_2(_depth, 0n), function () {
      return _self;
    }, function () {
      let _answer = [];
      _do_2(_self, function (_each) {
        return _if_3(_isCollection_1(_each), function () {
          return _addAllInPlace_2(
            _answer,
            _flattenTo_2(_each, _hyphenMinus_2(_depth, 1n)),
          );
        }, function () {
          return _addInPlace_2(_answer, _each);
        });
      });
      return _answer;
    });
  },
], [
  ["foldLeft"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuZm9sZExlZnRQcmVmaXgoc2VsZi5zaXplLCBhRnVuY3Rpb24vMikKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _foldLeftPrefix_3(_self, _size_1(_self), _aFunction_2);
  },
], [
  ["foldLeftPrefix"],
  ["self", "count", "aFunction/2"],
  "eyA6c2VsZiA6Y291bnQgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlmRW1wdHkgewoJCQlzZWxmLmVycm9yRW1wdHlDb2xsZWN0aW9uCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmWzFdOwoJCQkyLnRvRG8oc2VsZi5zaXplKSB7IDppbmRleCB8CgkJCQlhbnN3ZXIgOj0gYUZ1bmN0aW9uKGFuc3dlciwgc2VsZltpbmRleF0pCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _count, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _count, _aFunction_2",
    );

    return _ifEmpty_3(_self, function () {
      return _errorEmptyCollection_1(_self);
    }, function () {
      let _answer = _at_2(_self, 1n);
      _toDo_3(2n, _size_1(_self), function (_index) {
        return _answer = _aFunction_2(_answer, _at_2(_self, _index));
      });
      return _answer;
    });
  },
], [
  ["foldList"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlsZXQgYW5zd2VyID0gW2FuT2JqZWN0XTsKCQlsZXQgYWNjdW11bGF0b3IgPSBhbk9iamVjdDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhY2N1bXVsYXRvciA6PSBhRnVuY3Rpb24oYWNjdW11bGF0b3IsIGVhY2gpOwoJCQlhbnN3ZXIuYWRkIShhY2N1bXVsYXRvcikKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    let _answer = [_anObject];
    let _accumulator = _anObject;
    _do_2(_self, function (_each) {
      _accumulator = _aFunction_2(_accumulator, _each);
      return _addInPlace_2(_answer, _accumulator);
    });
    return _answer;
  },
], [
  ["foldRight"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuZm9sZFJpZ2h0UHJlZml4KHNlbGYuc2l6ZSwgYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _foldRightPrefix_3(_self, _size_1(_self), _aFunction_2);
  },
], [
  ["foldRightPrefix"],
  ["self", "count", "aFunction/2"],
  "eyA6c2VsZiA6Y291bnQgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlmRW1wdHkgewoJCQlzZWxmLmVycm9yRW1wdHlDb2xsZWN0aW9uCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmW2NvdW50XTsKCQkJKGNvdW50IC0gMSkudG9CeURvKDEsIC0xKSB7IDppbmRleCB8CgkJCQlhbnN3ZXIgOj0gYUZ1bmN0aW9uKHNlbGZbaW5kZXhdLCBhbnN3ZXIpCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _count, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _count, _aFunction_2",
    );

    return _ifEmpty_3(_self, function () {
      return _errorEmptyCollection_1(_self);
    }, function () {
      let _answer = _at_2(_self, _count);
      _toByDo_4(_hyphenMinus_2(_count, 1n), 1n, -1n, function (_index) {
        return _answer = _aFunction_2(_at_2(_self, _index), _answer);
      });
      return _answer;
    });
  },
], [
  ["foldedIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWluZGV4LmZvbGQoMSwgc2VsZi5zaXplKQoJfQ==",
  function (_self, _index) {
    return _fold_3(_index, 1n, _size_1(_self));
  },
], [
  ["forceToPaddingWith"],
  ["self", "length", "anObject"],
  "eyA6c2VsZiA6bGVuZ3RoIDphbk9iamVjdCB8CgkJbGV0IGFuc3dlciA9IHNlbGYubmV3KGxlbmd0aCk7CgkJYW5zd2VyLmF0QWxsUHV0IShhbk9iamVjdCk7CgkJYW5zd2VyLnJlcGxhY2VGcm9tVG9XaXRoU3RhcnRpbmdBdCEoMSwgc2VsZi5zaXplLm1pbihsZW5ndGgpLCBzZWxmLCAxKTsKCQlhbnN3ZXIKCX0=",
  function (_self, _length, _anObject) {
    let _answer = _new_2(_self, _length);
    _atAllPutInPlace_2(_answer, _anObject);
    _replaceFromToWithStartingAtInPlace_5(
      _answer,
      1n,
      _min_2(_size_1(_self), _length),
      _self,
      1n,
    );
    return _answer;
  },
], [
  ["fourth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZlsxICsgM10KCX0=",
  function (_self) {
    return _at_2(_self, _plusSign_2(1n, 3n));
  },
], [
  ["fourth"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3B5RnJvbVRvKG4gKiAzICsgMSwgbiAqIDQpCgl9",
  function (_self, _n) {
    return _copyFromTo_3(
      _self,
      _plusSign_2(_asterisk_2(_n, 3n), 1n),
      _asterisk_2(_n, 4n),
    );
  },
], [
  ["from"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6YUNvbGxlY3Rpb24gfAoJCQlhQ29sbGVjdGlvbi5hdEFsbChzZWxmKQoJCX0KCX0=",
  function (_self) {
    return function (_aCollection) {
      return _atAll_2(_aCollection, _self);
    };
  },
], [
  ["from"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmF0QWxsKHNlbGYpCgl9",
  function (_self, _aCollection) {
    return _atAll_2(_aCollection, _self);
  },
], [
  ["fromContinuedFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgfiBbMExdKS5pZiB7CgkJCTAvMQoJCX0gewoJCQlsZXQgYW5zd2VyID0gMC8xOwoJCQlzZWxmLnJldmVyc2VEbyB7IDplYWNoIHwKCQkJCWxldCBuZXh0RGl2aXNvciA9IGVhY2ggKyBhbnN3ZXI7CgkJCQluZXh0RGl2aXNvci5pc1plcm8uaWZGYWxzZSB7CgkJCQkJYW5zd2VyIDo9IDFMIC8gbmV4dERpdmlzb3IKCQkJCX0KCQkJfTsKCQkJMUwgLyBhbnN3ZXIKCQl9Cgl9",
  function (_self) {
    return _if_3(_tilde_2(_self, [0n]), function () {
      return _Fraction_2(0n, 1n);
    }, function () {
      let _answer = _Fraction_2(0n, 1n);
      _reverseDo_2(_self, function (_each) {
        let _nextDivisor = _plusSign_2(_each, _answer);
        return _ifFalse_2(_isZero_1(_nextDivisor), function () {
          return _answer = _solidus_2(1n, _nextDivisor);
        });
      });
      return _solidus_2(1n, _answer);
    });
  },
], [
  ["fromDigits"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNWZWN0b3IuaWYgewoJCQlsZXQgYW5zd2VyID0gMEw7CgkJCWxldCBtID0gMUw7CgkJCUludGVnZXIoc2VsZikucmV2ZXJzZURvIHsgOmVhY2ggfAoJCQkJYW5zd2VyIDo9IGFuc3dlciArIChlYWNoICogbSk7CgkJCQltIDo9IG0gKiByYWRpeAoJCQl9OwoJCQlhbnN3ZXIKCQl9IHsKCQkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5mcm9tRGlnaXRzKHJhZGl4KQoJCQl9CgkJfQoJfQ==",
  function (_self, _radix) {
    return _if_3(_isVector_1(_self), function () {
      let _answer = 0n;
      let _m = 1n;
      _reverseDo_2(_Integer_1(_self), function (_each) {
        _answer = _plusSign_2(_answer, _asterisk_2(_each, _m));
        return _m = _asterisk_2(_m, _radix);
      });
      return _answer;
    }, function () {
      return _collect_2(_self, function (_each) {
        return _fromDigits_2(_each, _radix);
      });
    });
  },
], [
  ["fromDigits"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcm9tRGlnaXRzKDEwTCkKCX0=",
  function (_self) {
    return _fromDigits_2(_self, 10n);
  },
], [
  ["fromToDo"],
  ["self", "start", "stop", "aFunction/1"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOmFGdW5jdGlvbi8xIHwKCQlzdGFydC50b0RvKHN0b3ApIHsgOmluZGV4IHwKCQkJYUZ1bmN0aW9uKHNlbGZbaW5kZXhdKQoJCX0KCX0=",
  function (_self, _start, _stop, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _start, _stop, _aFunction_1",
    );

    return _toDo_3(_start, _stop, function (_index) {
      return _aFunction_1(_at_2(_self, _index));
    });
  },
], [
  ["fromToIndicesAndValuesDo"],
  ["self", "start", "stop", "aFunction/2"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOmFGdW5jdGlvbi8yIHwKCQlzdGFydC50b0RvKHN0b3ApIHsgOmluZGV4IHwKCQkJYUZ1bmN0aW9uKGluZGV4LCBzZWxmW2luZGV4XSkKCQl9Cgl9",
  function (_self, _start, _stop, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _start, _stop, _aFunction_2",
    );

    return _toDo_3(_start, _stop, function (_index) {
      return _aFunction_2(_index, _at_2(_self, _index));
    });
  },
], [
  ["fromToPutInPlace"],
  ["self", "startIndex", "endIndex", "anObject"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6ZW5kSW5kZXggOmFuT2JqZWN0IHwKCQkoc3RhcnRJbmRleCA+IGVuZEluZGV4KS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IHdyaXR0ZW4gPSAxOwoJCQlsZXQgdG9Xcml0ZSA9IGVuZEluZGV4IC0gc3RhcnRJbmRleCArIDE7CgkJCWxldCB0aGlzV3JpdGUgPSBuaWw7CgkJCXNlbGZbc3RhcnRJbmRleF0gOj0gYW5PYmplY3Q7CgkJCXsKCQkJCXdyaXR0ZW4gPCB0b1dyaXRlCgkJCX0ud2hpbGVUcnVlIHsKCQkJCXRoaXNXcml0ZSA6PSB3cml0dGVuLm1pbih0b1dyaXRlIC0gd3JpdHRlbik7CgkJCQlzZWxmLnJlcGxhY2VGcm9tVG9XaXRoU3RhcnRpbmdBdCEoCgkJCQkJc3RhcnRJbmRleCArIHdyaXR0ZW4sCgkJCQkJc3RhcnRJbmRleCArIHdyaXR0ZW4gKyB0aGlzV3JpdGUgLSAxLAoJCQkJCXNlbGYsCgkJCQkJc3RhcnRJbmRleAoJCQkJKTsKCQkJCXdyaXR0ZW4gOj0gd3JpdHRlbiArIHRoaXNXcml0ZQoJCQl9CgkJfTsKCQlhbk9iamVjdAoJfQ==",
  function (_self, _startIndex, _endIndex, _anObject) {
    _if_3(_greaterThanSign_2(_startIndex, _endIndex), function () {
      return _self;
    }, function () {
      let _written = 1n;
      let _toWrite = _plusSign_2(_hyphenMinus_2(_endIndex, _startIndex), 1n);
      let _thisWrite = null;
      _putInPlace_3(_self, _startIndex, _anObject);
      return _whileTrue_2(function () {
        return _lessThanSign_2(_written, _toWrite);
      }, function () {
        _thisWrite = _min_2(_written, _hyphenMinus_2(_toWrite, _written));
        _replaceFromToWithStartingAtInPlace_5(
          _self,
          _plusSign_2(_startIndex, _written),
          _hyphenMinus_2(
            _plusSign_2(_plusSign_2(_startIndex, _written), _thisWrite),
            1n,
          ),
          _self,
          _startIndex,
        );
        return _written = _plusSign_2(_written, _thisWrite);
      });
    });
    return _anObject;
  },
], [
  ["gradient"],
  ["y", "h"],
  "eyA6eSA6aCB8CgkJbGV0IG4gPSB5LnNpemU7CgkJMS50byhuKS5jb2xsZWN0IHsgOmkgfAoJCQkoaSA9IDEpLmlmIHsKCQkJCXlbMl0gLSB5WzFdCgkJCX0gewoJCQkJKGkgPSBuKS5pZiB7CgkJCQkJeVtpXSAtIHlbaSAtIDFdCgkJCQl9IHsKCQkJCQkoeVtpICsgMV0gLSB5W2kgLSAxXSkgLyAyCgkJCQl9CgkJCX0KCQl9IC8gaAoJfQ==",
  function (_y, _h) {
    let _n = _size_1(_y);
    return _solidus_2(
      _collect_2(_to_2(1n, _n), function (_i) {
        return _if_3(_equalsSign_2(_i, 1n), function () {
          return _hyphenMinus_2(_at_2(_y, 2n), _at_2(_y, 1n));
        }, function () {
          return _if_3(_equalsSign_2(_i, _n), function () {
            return _hyphenMinus_2(
              _at_2(_y, _i),
              _at_2(_y, _hyphenMinus_2(_i, 1n)),
            );
          }, function () {
            return _solidus_2(
              _hyphenMinus_2(
                _at_2(_y, _plusSign_2(_i, 1n)),
                _at_2(_y, _hyphenMinus_2(_i, 1n)),
              ),
              2n,
            );
          });
        });
      }),
      _h,
    );
  },
], [
  ["groupsDo"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlsZXQgYXJndW1lbnRDb3VudCA9IGFGdW5jdGlvbi5hcmd1bWVudENvdW50OwoJCWFyZ3VtZW50Q291bnQuY2FzZU9mKAoJCQlbCgkJCQkwIC0+IHsgc2VsZi5lcnJvcignZ3JvdXBzRG86IEF0IGxlYXN0IG9uZSBmdW5jdGlvbiBhcmd1bWVudCBleHBlY3RlZCcpIH0sCgkJCQkxIC0+IHsgc2VsZi5kbyhhRnVuY3Rpb24pIH0sCgkJCQkyIC0+IHsgc2VsZi5wYWlyc0RvKGFGdW5jdGlvbikgfQoJCQldCgkJKSB7CgkJCWxldCBhcmd1bWVudExpc3QgPSBMaXN0KGFyZ3VtZW50Q291bnQsIG5pbCk7CgkJCWxldCBpbmRleCA9IDE7CgkJCWxldCBlbmRJbmRleCA9IHNlbGYuc2l6ZSAtIGFyZ3VtZW50Q291bnQgKyAxOwoJCQl7CgkJCQlpbmRleCA8PSBlbmRJbmRleAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlhcmd1bWVudExpc3QucmVwbGFjZUZyb21Ub1dpdGhTdGFydGluZ0F0ISgKCQkJCQkxLAoJCQkJCWFyZ3VtZW50Q291bnQsCgkJCQkJc2VsZiwKCQkJCQlpbmRleAoJCQkJKTsKCQkJCWFGdW5jdGlvbi5hcHBseUxpc3QoYXJndW1lbnRMaXN0KTsKCQkJCWluZGV4IDo9IGluZGV4ICsgYXJndW1lbnRDb3VudAoJCQl9CgkJfQoJfQ==",
  function (_self, _aFunction) {
    let _argumentCount = _argumentCount_1(_aFunction);
    return _caseOf_3(_argumentCount, [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _error_2(
          _self,
          "groupsDo: At least one function argument expected",
        );
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _do_2(_self, _aFunction);
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _pairsDo_2(_self, _aFunction);
      }),
    ], function () {
      let _argumentList = _List_2(_argumentCount, null);
      let _index = 1n;
      let _endIndex = _plusSign_2(
        _hyphenMinus_2(_size_1(_self), _argumentCount),
        1n,
      );
      return _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_index, _endIndex);
      }, function () {
        _replaceFromToWithStartingAtInPlace_5(
          _argumentList,
          1n,
          _argumentCount,
          _self,
          _index,
        );
        _applyList_2(_aFunction, _argumentList);
        return _index = _plusSign_2(_index, _argumentCount);
      });
    });
  },
], [
  ["growBy"],
  ["self", "length"],
  "eyA6c2VsZiA6bGVuZ3RoIHwKCQkobGVuZ3RoIDwgMSkuaWYgewoJCQlzZWxmLmNvcHlGcm9tVG8oMSwgc2VsZi5zaXplICsgbGVuZ3RoKQoJCX0gewoJCQlsZXQgYW5zd2VyID0gc2VsZi5uZXdPZlNpemUoc2VsZi5zaXplICsgbGVuZ3RoKTsKCQkJYW5zd2VyLnJlcGxhY2VGcm9tVG9XaXRoU3RhcnRpbmdBdCEoMSwgc2VsZi5zaXplLCBzZWxmLCAxKQoJCX0KCX0=",
  function (_self, _length) {
    return _if_3(_lessThanSign_2(_length, 1n), function () {
      return _copyFromTo_3(_self, 1n, _plusSign_2(_size_1(_self), _length));
    }, function () {
      let _answer = _newOfSize_2(_self, _plusSign_2(_size_1(_self), _length));
      return _replaceFromToWithStartingAtInPlace_5(
        _answer,
        1n,
        _size_1(_self),
        _self,
        1n,
      );
    });
  },
], [
  ["hasEqualElements"],
  ["self", "otherCollection", "aFunction/2"],
  "eyA6c2VsZiA6b3RoZXJDb2xsZWN0aW9uIDphRnVuY3Rpb24vMiB8CgkJKAoJCQlvdGhlckNvbGxlY3Rpb24uaXNTZXF1ZW5jZSAmIHsKCQkJCXNlbGYuc2l6ZSA9IG90aGVyQ29sbGVjdGlvbi5zaXplCgkJCX0KCQkpLmlmIHsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQlzZWxmLmluZGljZXNEbyB7IDppbmRleCB8CgkJCQkJYUZ1bmN0aW9uKHNlbGZbaW5kZXhdLCBvdGhlckNvbGxlY3Rpb25baW5kZXhdKS5pZkZhbHNlIHsKCQkJCQkJZmFsc2UucmV0dXJuCgkJCQkJfQoJCQkJfTsKCQkJCXRydWUKCQkJfQoJCX0gewoJCQlmYWxzZQoJCX0KCX0=",
  function (_self, _otherCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _otherCollection, _aFunction_2",
    );

    return _if_3(
      _ampersand_2(_isSequence_1(_otherCollection), function () {
        return _equalsSign_2(_size_1(_self), _size_1(_otherCollection));
      }),
      function () {
        return _withReturn_1(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          );

          _indicesDo_2(_self, function (_index) {
            return _ifFalse_2(
              _aFunction_2(
                _at_2(_self, _index),
                _at_2(_otherCollection, _index),
              ),
              function () {
                return _return_1(false);
              },
            );
          });
          return true;
        });
      },
      function () {
        return false;
      },
    );
  },
], [
  ["hasEqualElements"],
  ["self", "otherCollection"],
  "eyA6c2VsZiA6b3RoZXJDb2xsZWN0aW9uIHwKCQlzZWxmLmhhc0VxdWFsRWxlbWVudHMob3RoZXJDb2xsZWN0aW9uLCBpc0VxdWFsLzIpCgl9",
  function (_self, _otherCollection) {
    return _hasEqualElements_3(_self, _otherCollection, _isEqual_2);
  },
], [
  ["highWaterMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSAtSW5maW5pdHk7CgkJbGV0IGEgPSBbXTsKCQlsZXQgYiA9IFtdOwoJCXNlbGYud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlsZXQgYyA9IChlYWNoID4geCk7CgkJCWMuaWZUcnVlIHsKCQkJCXggOj0gZWFjaDsKCQkJCWEuYWRkIShlYWNoKTsKCQkJCWIuYWRkIShpbmRleCkKCQkJfQoJCX07CgkJW2EsIGJdCgl9",
  function (_self) {
    let _x = -Infinity;
    let _a = [];
    let _b = [];
    _withIndexDo_2(_self, function (_each, _index) {
      let _c = _greaterThanSign_2(_each, _x);
      return _ifTrue_2(_c, function () {
        _x = _each;
        _addInPlace_2(_a, _each);
        return _addInPlace_2(_b, _index);
      });
    });
    return [_a, _b];
  },
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5kZXhPZihhbk9iamVjdCkgIT0gMAoJfQ==",
  function (_self, _anObject) {
    return _exclamationMarkEqualsSign_2(_indexOf_2(_self, _anObject), 0n);
  },
], [
  ["includesIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWluZGV4LmlzSW50ZWdlclZhbHVlZE51bWJlciAmIHsKCQkJaW5kZXggPiAwICYgewoJCQkJaW5kZXggPD0gc2VsZi5zaXplCgkJCX0KCQl9Cgl9",
  function (_self, _index) {
    return _ampersand_2(_isIntegerValuedNumber_1(_index), function () {
      return _ampersand_2(_greaterThanSign_2(_index, 0n), function () {
        return _lessThanSignEqualsSign_2(_index, _size_1(_self));
      });
    });
  },
], [
  ["indexOf"],
  ["self", "anElement"],
  "eyA6c2VsZiA6YW5FbGVtZW50IHwKCQlzZWxmLmluZGV4T2ZTdGFydGluZ0F0QnkoYW5FbGVtZW50LCAxTCwgaXNFcXVhbC8yKQoJfQ==",
  function (_self, _anElement) {
    return _indexOfStartingAtBy_4(_self, _anElement, 1n, _isEqual_2);
  },
], [
  ["indexOfBy"],
  ["self", "anElement", "aFunction/2"],
  "eyA6c2VsZiA6YW5FbGVtZW50IDphRnVuY3Rpb24vMiB8CgkJc2VsZi5pbmRleE9mU3RhcnRpbmdBdEJ5KGFuRWxlbWVudCwgMUwsIGFGdW5jdGlvbi8yKQoJfQ==",
  function (_self, _anElement, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anElement, _aFunction_2",
    );

    return _indexOfStartingAtBy_4(_self, _anElement, 1n, _aFunction_2);
  },
], [
  ["indexOfIfAbsent"],
  ["self", "anElement", "exceptionFunction/0"],
  "eyA6c2VsZiA6YW5FbGVtZW50IDpleGNlcHRpb25GdW5jdGlvbi8wIHwKCQlsZXQgaW5kZXggPSBzZWxmLmluZGV4T2ZTdGFydGluZ0F0QnkoYW5FbGVtZW50LCAxTCwgaXNFcXVhbC8yKTsKCQkoaW5kZXggPSAwTCkuaWYgewoJCQlleGNlcHRpb25GdW5jdGlvbigpCgkJfSB7CgkJCWluZGV4CgkJfQoJfQ==",
  function (_self, _anElement, _exceptionFunction_0) {
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _anElement, _exceptionFunction_0",
    );

    let _index = _indexOfStartingAtBy_4(_self, _anElement, 1n, _isEqual_2);
    return _if_3(_equalsSign_2(_index, 0n), function () {
      return _exceptionFunction_0();
    }, function () {
      return _index;
    });
  },
], [
  ["indexOfStartingAtBy"],
  ["self", "anElement", "start", "aFunction/2"],
  "eyA6c2VsZiA6YW5FbGVtZW50IDpzdGFydCA6YUZ1bmN0aW9uLzIgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzdGFydC50b0RvKHNlbGYuc2l6ZSkgeyA6aW5kZXggfAoJCQkJYUZ1bmN0aW9uKHNlbGZbaW5kZXhdLCBhbkVsZW1lbnQpLmlmVHJ1ZSB7CgkJCQkJaW5kZXgucmV0dXJuCgkJCQl9CgkJCX07CgkJCTBMCgkJfQoJfQ==",
  function (_self, _anElement, _start, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anElement, _start, _aFunction_2",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(_start, _size_1(_self), function (_index) {
        return _ifTrue_2(
          _aFunction_2(_at_2(_self, _index), _anElement),
          function () {
            return _return_1(_index);
          },
        );
      });
      return 0n;
    });
  },
], [
  ["indexValueAssociations"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCXNlbGYud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlhbnN3ZXJbaW5kZXhdIDo9IChpbmRleCAtPiBlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = _List_2(_size_1(_self), null);
    _withIndexDo_2(_self, function (_each, _index) {
      return _putInPlace_3(
        _answer,
        _index,
        _hyphenMinusGreaterThanSign_2(_index, _each),
      );
    });
    return _answer;
  },
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG8oc2VsZi5zaXplKQoJfQ==",
  function (_self) {
    return _to_2(1n, _size_1(_self));
  },
], [
  ["indicesAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlhRnVuY3Rpb24oaW5kZXgsIGVhY2gpCgkJfQoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _withIndexDo_2(_self, function (_each, _index) {
      return _aFunction_2(_index, _each);
    });
  },
], [
  ["indicesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTFMLnRvRG8oc2VsZi5zaXplLCBhRnVuY3Rpb24vMSk7CgkJbmlsCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    _toDo_3(1n, _size_1(_self), _aFunction_1);
    return null;
  },
], [
  ["injectInto"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlsZXQgYW5zd2VyID0gYW5PYmplY3Q7CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQlhbnN3ZXIgOj0gYUZ1bmN0aW9uKGFuc3dlciwgc2VsZltpbmRleF0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    let _answer = _anObject;
    _indicesDo_2(_self, function (_index) {
      return _answer = _aFunction_2(_answer, _at_2(_self, _index));
    });
    return _answer;
  },
], [
  ["intercalate"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmRvU2VwYXJhdGVkQnkgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfSB7CgkJCWFuc3dlci5hZGRBbGwhKGFDb2xsZWN0aW9uKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aCollection) {
    let _answer = [];
    _doSeparatedBy_3(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    }, function () {
      return _addAllInPlace_2(_answer, _aCollection);
    });
    return _answer;
  },
], [
  ["intersperse"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmRvU2VwYXJhdGVkQnkgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfSB7CgkJCWFuc3dlci5hZGQhKGFuT2JqZWN0KQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _anObject) {
    let _answer = [];
    _doSeparatedBy_3(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    }, function () {
      return _addInPlace_2(_answer, _anObject);
    });
    return _answer;
  },
], [
  ["isAlternating"],
  ["self", "z"],
  "eyA6c2VsZiA6eiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKGsgPCAyKS5pZiB7CgkJCWZhbHNlCgkJfSB7CgkJCVstMSAxXS5pbmNsdWRlcyh6KS5pZkZhbHNlIHsKCQkJCXNlbGYuZXJyb3IoJ2lzQWx0ZXJuYXRpbmc6IGludmFsaWQgeicpCgkJCX07CgkJCTIudG8oaykuYWxsU2F0aXNmeSB7IDppIHwKCQkJCWxldCB4ID0gc2VsZltpIC0gMV0uY29tcGFyZShzZWxmW2ldKTsKCQkJCWxldCByID0gKDAgLSB4KSA9IHo7CgkJCQl6IDo9IHg7CgkJCQlyCgkJCX0KCQl9Cgl9",
  function (_self, _z) {
    let _k = _size_1(_self);
    return _if_3(_lessThanSign_2(_k, 2n), function () {
      return false;
    }, function () {
      _ifFalse_2(_includes_2([-1n, 1n], _z), function () {
        return _error_2(_self, "isAlternating: invalid z");
      });
      return _allSatisfy_2(_to_2(2n, _k), function (_i) {
        let _x = _compare_2(
          _at_2(_self, _hyphenMinus_2(_i, 1n)),
          _at_2(_self, _i),
        );
        let _r = _equalsSign_2(_hyphenMinus_2(0n, _x), _z);
        _z = _x;
        return _r;
      });
    });
  },
], [
  ["isArithmeticProgression"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCShzZWxmLnNpemUgPD0gMSkuaWYgewoJCQl0cnVlCgkJfSB7CgkJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkJc2VsZi5hZGphY2VudFBhaXJzRG8geyA6YSA6YiB8CgkJCQkJYUZ1bmN0aW9uKGIgLSBhLCBhTnVtYmVyKS5pZkZhbHNlIHsKCQkJCQkJZmFsc2UucmV0dXJuCgkJCQkJfQoJCQkJfTsKCQkJCXRydWUKCQkJfQoJCX0KCX0=",
  function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    );

    return _if_3(_lessThanSignEqualsSign_2(_size_1(_self), 1n), function () {
      return true;
    }, function () {
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _adjacentPairsDo_2(_self, function (_a, _b) {
          return _ifFalse_2(
            _aFunction_2(_hyphenMinus_2(_b, _a), _aNumber),
            function () {
              return _return_1(false);
            },
          );
        });
        return true;
      });
    });
  },
], [
  ["isArithmeticProgression"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA8PSAxKS5pZiB7CgkJCXRydWUKCQl9IHsKCQkJc2VsZi5pc0FyaXRobWV0aWNQcm9ncmVzc2lvbihzZWxmLnNlY29uZCAtIHNlbGYuZmlyc3QsIGlzRXF1YWwvMikKCQl9Cgl9",
  function (_self) {
    return _if_3(_lessThanSignEqualsSign_2(_size_1(_self), 1n), function () {
      return true;
    }, function () {
      return _isArithmeticProgression_3(
        _self,
        _hyphenMinus_2(_second_1(_self), _first_1(_self)),
        _isEqual_2,
      );
    });
  },
], [
  ["isBitVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmlzWmVybyB8IHsKCQkJCWVhY2guaXNPbmUKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _allSatisfy_2(_self, function (_each) {
      return _verticalLine_2(_isZero_1(_each), function () {
        return _isOne_1(_each);
      });
    });
  },
], [
  ["isClose"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNFcXVhbEJ5KGFuT2JqZWN0LCBpc0Nsb3NlLzIpCgl9",
  function (_self, _anObject) {
    return _isEqualBy_3(_self, _anObject, _isClose_2);
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQkoc2VsZiA9PSBhbk9iamVjdCkgfCB7CgkJCShzZWxmLnR5cGVOYW1lID0gYW5PYmplY3QudHlwZU5hbWUpICYgewoJCQkJc2VsZi5oYXNFcXVhbEVsZW1lbnRzKGFuT2JqZWN0LCBhRnVuY3Rpb24vMikKCQkJfQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _verticalLine_2(
      _equalsSignEqualsSign_2(_self, _anObject),
      function () {
        return _ampersand_2(
          _equalsSign_2(_typeName_1(_self), _typeName_1(_anObject)),
          function () {
            return _hasEqualElements_3(_self, _anObject, _aFunction_2);
          },
        );
      },
    );
  },
], [
  ["isGeometricProgression"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA8PSAxKS5pZiB7CgkJCXRydWUKCQl9IHsKCQkJc2VsZi5pc0dlb21ldHJpY1Byb2dyZXNzaW9uQnkoc2VsZi5zZWNvbmQgLyBzZWxmLmZpcnN0LCBpc0VxdWFsLzIpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_lessThanSignEqualsSign_2(_size_1(_self), 1n), function () {
      return true;
    }, function () {
      return _isGeometricProgressionBy_3(
        _self,
        _solidus_2(_second_1(_self), _first_1(_self)),
        _isEqual_2,
      );
    });
  },
], [
  ["isGeometricProgressionBy"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCShzZWxmLnNpemUgPD0gMSkuaWYgewoJCQl0cnVlCgkJfSB7CgkJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkJc2VsZi5hZGphY2VudFBhaXJzRG8geyA6YSA6YiB8CgkJCQkJYUZ1bmN0aW9uKGIgLyBhLCBhTnVtYmVyKS5pZkZhbHNlIHsKCQkJCQkJZmFsc2UucmV0dXJuCgkJCQkJfQoJCQkJfTsKCQkJCXRydWUKCQkJfQoJCX0KCX0=",
  function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    );

    return _if_3(_lessThanSignEqualsSign_2(_size_1(_self), 1n), function () {
      return true;
    }, function () {
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _adjacentPairsDo_2(_self, function (_a, _b) {
          return _ifFalse_2(
            _aFunction_2(_solidus_2(_b, _a), _aNumber),
            function () {
              return _return_1(false);
            },
          );
        });
        return true;
      });
    });
  },
], [
  ["isLexicographicallyLeastRotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBzZWxmLmxleGljb2dyYXBoaWNhbGx5TGVhc3RSb3RhdGlvblN0YXJ0SW5kZXg7CgkJaSA9IDEgfCB7CgkJCXNlbGYgPSBzZWxmLnJvdGF0ZUxlZnQoaSAtIDEpCgkJfQoJfQ==",
  function (_self) {
    let _i = _lexicographicallyLeastRotationStartIndex_1(_self);
    return _verticalLine_2(_equalsSign_2(_i, 1n), function () {
      return _equalsSign_2(_self, _rotateLeft_2(_self, _hyphenMinus_2(_i, 1n)));
    });
  },
], [
  ["isLogarithmicallyConcave"],
  ["a"],
  "eyA6YSB8CgkJbGV0IG4gPSBhLnNpemU7CgkJKG4gPCAzKSB8IHsKCQkJMi50byhuIC0gMSkuYWxsU2F0aXNmeSB7IDppIHwKCQkJCWFbaV0uc3F1YXJlID49IChhW2kgLSAxXSAqIGFbaSArIDFdKQoJCQl9CgkJfQoJfQ==",
  function (_a) {
    let _n = _size_1(_a);
    return _verticalLine_2(_lessThanSign_2(_n, 3n), function () {
      return _allSatisfy_2(_to_2(2n, _hyphenMinus_2(_n, 1n)), function (_i) {
        return _greaterThanSignEqualsSign_2(
          _square_1(_at_2(_a, _i)),
          _asterisk_2(
            _at_2(_a, _hyphenMinus_2(_i, 1n)),
            _at_2(_a, _plusSign_2(_i, 1n)),
          ),
        );
      });
    });
  },
], [
  ["isNecklace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xleGljb2dyYXBoaWNhbGx5TGVhc3RSb3RhdGlvbgoJfQ==",
  function (_self) {
    return _isLexicographicallyLeastRotation_1(_self);
  },
], [
  ["isOctetSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmlzSW50ZWdlclZhbHVlZE51bWJlciAmIHsKCQkJCWVhY2guaXNCZXR3ZWVuKDAsIDI1NSkKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _allSatisfy_2(_self, function (_each) {
      return _ampersand_2(_isIntegerValuedNumber_1(_each), function () {
        return _isBetween_3(_each, 0n, 255n);
      });
    });
  },
], [
  ["isPalindrome"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKGsgPCAyKS5pZiB7CgkJCXRydWUKCQl9IHsKCQkJMS50byhrIC8vIDIpLmFsbFNhdGlzZnkgeyA6aSB8CgkJCQlzZWxmW2ldID0gc2VsZltrICsgMSAtIGldCgkJCX0KCQl9Cgl9",
  function (_self) {
    let _k = _size_1(_self);
    return _if_3(_lessThanSign_2(_k, 2n), function () {
      return true;
    }, function () {
      return _allSatisfy_2(_to_2(1n, _solidusSolidus_2(_k, 2n)), function (_i) {
        return _equalsSign_2(
          _at_2(_self, _i),
          _at_2(_self, _hyphenMinus_2(_plusSign_2(_k, 1n), _i)),
        );
      });
    });
  },
], [
  ["isPrefixOf"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5iZWdpbnNXaXRoKHNlbGYpCgl9",
  function (_self, _operand) {
    return _beginsWith_2(_operand, _self);
  },
], [
  ["isRegularlySpaced"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKGsgPD0gMikuaWYgewoJCQl0cnVlCgkJfSB7CgkJCWxldCB6ID0gc2VsZlsyXSAtIHNlbGZbMV07CgkJCTMudG8oaykuYWxsU2F0aXNmeSB7IDppIHwKCQkJCShzZWxmW2ldIC0gc2VsZltpIC0gMV0pID0gegoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _k = _size_1(_self);
    return _if_3(_lessThanSignEqualsSign_2(_k, 2n), function () {
      return true;
    }, function () {
      let _z = _hyphenMinus_2(_at_2(_self, 2n), _at_2(_self, 1n));
      return _allSatisfy_2(_to_2(3n, _k), function (_i) {
        return _equalsSign_2(
          _hyphenMinus_2(
            _at_2(_self, _i),
            _at_2(_self, _hyphenMinus_2(_i, 1n)),
          ),
          _z,
        );
      });
    });
  },
], [
  ["isRotation"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJcC5maW5kUm90YXRpb24ocSkuaXNOb3ROaWwKCX0=",
  function (_p, _q) {
    return _isNotNil_1(_findRotation_2(_p, _q));
  },
], [
  ["isSequence"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isSquareFreeWord"],
  ["x"],
  "eyA6eCB8CgkJbGV0IG4gPSB4LnNpemU7CgkJMS50byhuIC8vIDIpLmFsbFNhdGlzZnkgeyA6bSB8CgkJCTEudG8obiAtICgyICogbSkgKyAxKS5ub25lU2F0aXNmeSB7IDppIHwKCQkJCTAudG8obSAtIDEpLmFsbFNhdGlzZnkgeyA6aiB8CgkJCQkJbGV0IHAgPSBpICsgajsKCQkJCQlsZXQgcSA9IGkgKyBtICsgajsKCQkJCQl4W3BdID0geFtxXQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_x) {
    let _n = _size_1(_x);
    return _allSatisfy_2(_to_2(1n, _solidusSolidus_2(_n, 2n)), function (_m) {
      return _noneSatisfy_2(
        _to_2(1n, _plusSign_2(_hyphenMinus_2(_n, _asterisk_2(2n, _m)), 1n)),
        function (_i) {
          return _allSatisfy_2(
            _to_2(0n, _hyphenMinus_2(_m, 1n)),
            function (_j) {
              let _p = _plusSign_2(_i, _j);
              let _q = _plusSign_2(_plusSign_2(_i, _m), _j);
              return _equalsSign_2(_at_2(_x, _p), _at_2(_x, _q));
            },
          );
        },
      );
    });
  },
], [
  ["isSquareFreeWordExtension"],
  ["x", "l"],
  "eyA6eCA6bCB8CgkJbGV0IG4gPSB4LnNpemUgKyAxOwoJCXggOj0geCArKyBbbF07CgkJMS50byhuIC8vIDIpLm5vbmVTYXRpc2Z5IHsgOmkgfAoJCQkwLnRvKGkgLSAxKS5hbGxTYXRpc2Z5IHsgOmogfAoJCQkJbGV0IHAgPSBuIC0gajsKCQkJCWxldCBxID0gbiAtIGogLSBpOwoJCQkJeFtwXSA9IHhbcV0KCQkJfQoJCX0KCX0=",
  function (_x, _l) {
    let _n = _plusSign_2(_size_1(_x), 1n);
    _x = _plusSignPlusSign_2(_x, [_l]);
    return _noneSatisfy_2(_to_2(1n, _solidusSolidus_2(_n, 2n)), function (_i) {
      return _allSatisfy_2(_to_2(0n, _hyphenMinus_2(_i, 1n)), function (_j) {
        let _p = _hyphenMinus_2(_n, _j);
        let _q = _hyphenMinus_2(_hyphenMinus_2(_n, _j), _i);
        return _equalsSign_2(_at_2(_x, _p), _at_2(_x, _q));
      });
    });
  },
], [
  ["isSquareWord"],
  ["x"],
  "eyA6eCB8CgkJbGV0IG4gPSB4LnNpemU7CgkJKG4gPiAwKSAmIHsKCQkJbi5pc0V2ZW4gJiB7CgkJCQlsZXQgbSA9IG4gLy8gMjsKCQkJCTEudG8obSkuYWxsU2F0aXNmeSB7IDppIHwKCQkJCQl4W2ldID0geFtpICsgbV0KCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_x) {
    let _n = _size_1(_x);
    return _ampersand_2(_greaterThanSign_2(_n, 0n), function () {
      return _ampersand_2(_isEven_1(_n), function () {
        let _m = _solidusSolidus_2(_n, 2n);
        return _allSatisfy_2(_to_2(1n, _m), function (_i) {
          return _equalsSign_2(_at_2(_x, _i), _at_2(_x, _plusSign_2(_i, _m)));
        });
      });
    });
  },
], [
  ["isUnimodal"],
  ["x", "f/2"],
  "eyA6eCA6Zi8yIHwKCQkoeC5zaXplIDwgMykuaWYgewoJCQlmYWxzZQoJCX0gewoJCQlsZXQgbiA9IHguc2l6ZTsKCQkJbGV0IGkgPSAyOwoJCQl7CgkJCQlpIDwgbiAmIHsKCQkJCQlmKHhbaSAtIDFdLCB4W2ldKQoJCQkJfQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlpIDo9IGkgKyAxCgkJCX07CgkJCXsKCQkJCWkgPD0gbiAmIHsKCQkJCQlmKHhbaV0sIHhbaSAtIDFdKQoJCQkJfQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlpIDo9IGkgKyAxCgkJCX07CgkJCShpIC0gMSA9IG4pCgkJfQoJfQ==",
  function (_x, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _x, _f_2",
    );

    return _if_3(_lessThanSign_2(_size_1(_x), 3n), function () {
      return false;
    }, function () {
      let _n = _size_1(_x);
      let _i = 2n;
      _whileTrue_2(function () {
        return _ampersand_2(_lessThanSign_2(_i, _n), function () {
          return _f_2(_at_2(_x, _hyphenMinus_2(_i, 1n)), _at_2(_x, _i));
        });
      }, function () {
        return _i = _plusSign_2(_i, 1n);
      });
      _whileTrue_2(function () {
        return _ampersand_2(_lessThanSignEqualsSign_2(_i, _n), function () {
          return _f_2(_at_2(_x, _i), _at_2(_x, _hyphenMinus_2(_i, 1n)));
        });
      }, function () {
        return _i = _plusSign_2(_i, 1n);
      });
      return (_equalsSign_2(_hyphenMinus_2(_i, 1n), _n));
    });
  },
], [
  ["isUnimodal"],
  ["x"],
  "eyA6eCB8CgkJeC5pc1VuaW1vZGFsKGlzTGVzc09yRXF1YWwvMikKCX0=",
  function (_x) {
    return _isUnimodal_2(_x, _isLessOrEqual_2);
  },
], [
  ["isVeryClose"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNFcXVhbEJ5KGFuT2JqZWN0LCBpc1ZlcnlDbG9zZS8yKQoJfQ==",
  function (_self, _anObject) {
    return _isEqualBy_3(_self, _anObject, _isVeryClose_2);
  },
], [
  ["kadanesAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IC1JbmZpbml0eTsKCQlsZXQgY3VycmVudFN1bSA9IDBMOwoJCXNlbGYuZG8geyA6eCB8CgkJCWN1cnJlbnRTdW0gOj0gbWF4KHgsIGN1cnJlbnRTdW0gKyB4KTsKCQkJYW5zd2VyIDo9IG1heChhbnN3ZXIsIGN1cnJlbnRTdW0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = -Infinity;
    let _currentSum = 0n;
    _do_2(_self, function (_x) {
      _currentSum = _max_2(_x, _plusSign_2(_currentSum, _x));
      return _answer = _max_2(_answer, _currentSum);
    });
    return _answer;
  },
], [
  ["last"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZltzZWxmLnNpemVdCgl9",
  function (_self) {
    return _at_2(_self, _size_1(_self));
  },
], [
  ["last"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJc2VsZi5jb3B5RnJvbVRvKGsgLSBuICsgMUwsIGspCgl9",
  function (_self, _n) {
    let _k = _size_1(_self);
    return _copyFromTo_3(_self, _plusSign_2(_hyphenMinus_2(_k, _n), 1n), _k);
  },
], [
  ["last"],
  ["self", "n", "zero"],
  "eyA6c2VsZiA6biA6emVybyB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKGsgPj0gbikuaWYgewoJCQlzZWxmLmNvcHlGcm9tVG8oayAtIG4gKyAxTCwgaykKCQl9IHsKCQkJTGlzdChuIC0gaywgemVybykgKysgc2VsZgoJCX0KCX0=",
  function (_self, _n, _zero) {
    let _k = _size_1(_self);
    return _if_3(_greaterThanSignEqualsSign_2(_k, _n), function () {
      return _copyFromTo_3(_self, _plusSign_2(_hyphenMinus_2(_k, _n), 1n), _k);
    }, function () {
      return _plusSignPlusSign_2(_List_2(_hyphenMinus_2(_n, _k), _zero), _self);
    });
  },
], [
  ["lastIndexOf"],
  ["self", "anElement"],
  "eyA6c2VsZiA6YW5FbGVtZW50IHwKCQlzZWxmLmxhc3RJbmRleE9mU3RhcnRpbmdBdChhbkVsZW1lbnQsIHNlbGYuc2l6ZSkKCX0=",
  function (_self, _anElement) {
    return _lastIndexOfStartingAt_3(_self, _anElement, _size_1(_self));
  },
], [
  ["lastIndexOfIfAbsent"],
  ["self", "anElement", "exceptionFunction/0"],
  "eyA6c2VsZiA6YW5FbGVtZW50IDpleGNlcHRpb25GdW5jdGlvbi8wIHwKCQlsZXQgaW5kZXggPSBzZWxmLmxhc3RJbmRleE9mU3RhcnRpbmdBdChhbkVsZW1lbnQsIHNlbGYuc2l6ZSk7CgkJKGluZGV4ID0gMCkuaWYgewoJCQlleGNlcHRpb25GdW5jdGlvbigpCgkJfSB7CgkJCWluZGV4CgkJfQoJfQ==",
  function (_self, _anElement, _exceptionFunction_0) {
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _anElement, _exceptionFunction_0",
    );

    let _index = _lastIndexOfStartingAt_3(_self, _anElement, _size_1(_self));
    return _if_3(_equalsSign_2(_index, 0n), function () {
      return _exceptionFunction_0();
    }, function () {
      return _index;
    });
  },
], [
  ["lastIndexOfStartingAt"],
  ["self", "anElement", "lastIndex"],
  "eyA6c2VsZiA6YW5FbGVtZW50IDpsYXN0SW5kZXggfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlsYXN0SW5kZXgudG9CeURvKDEsIC0xKSB7IDppbmRleCB8CgkJCQkoc2VsZltpbmRleF0gPSBhbkVsZW1lbnQpLmlmVHJ1ZSB7CgkJCQkJaW5kZXgucmV0dXJuCgkJCQl9CgkJCX07CgkJCTAKCQl9Cgl9",
  function (_self, _anElement, _lastIndex) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toByDo_4(_lastIndex, 1n, -1n, function (_index) {
        return _ifTrue_2(
          _equalsSign_2(_at_2(_self, _index), _anElement),
          function () {
            return _return_1(_index);
          },
        );
      });
      return 0n;
    });
  },
], [
  ["lastIndexOfStartingAtIfAbsent"],
  ["self", "anElement", "lastIndex", "exceptionFunction/0"],
  "eyA6c2VsZiA6YW5FbGVtZW50IDpsYXN0SW5kZXggOmV4Y2VwdGlvbkZ1bmN0aW9uLzAgfAoJCWxldCBpbmRleCA9IHNlbGYubGFzdEluZGV4T2ZTdGFydGluZ0F0KGFuRWxlbWVudCwgbGFzdEluZGV4KTsKCQkoaW5kZXggPSAwKS5pZiB7CgkJCWV4Y2VwdGlvbkZ1bmN0aW9uKCkKCQl9IHsKCQkJaW5kZXgKCQl9Cgl9",
  function (_self, _anElement, _lastIndex, _exceptionFunction_0) {
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _anElement, _lastIndex, _exceptionFunction_0",
    );

    let _index = _lastIndexOfStartingAt_3(_self, _anElement, _lastIndex);
    return _if_3(_equalsSign_2(_index, 0n), function () {
      return _exceptionFunction_0();
    }, function () {
      return _index;
    });
  },
], [
  ["leastSquares"],
  ["m", "b"],
  "eyA6bSA6YiB8CgkJbGV0IHggPSBtLnRyYW5zcG9zZTsKCQlsZXQgeSA9IFtiXTsKCQlsZXQgY3ggPSBtOwoJCWxldCBjeSA9IHkudHJhbnNwb3NlOwoJCXguZG90KGN4KS5pbnZlcnNlLmRvdCh4KS5kb3QoY3kpLnRyYW5zcG9zZS5maXJzdAoJfQ==",
  function (_m, _b) {
    let _x = _transpose_1(_m);
    let _y = [_b];
    let _cx = _m;
    let _cy = _transpose_1(_y);
    return _first_1(
      _transpose_1(_dot_2(_dot_2(_inverse_1(_dot_2(_x, _cx)), _x), _cy)),
    );
  },
], [
  ["lengthWhile"],
  ["x", "f/1"],
  "eyA6eCA6Zi8xIHwKCQlsZXQgbiA9IHguc2l6ZTsKCQlsZXQgaSA9IDE7CgkJewoJCQlpIDw9IG4gJiB7CgkJCQlmKHhbaV0pCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWkgOj0gaSArIDEKCQl9OwoJCWkgLSAxCgl9",
  function (_x, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _x, _f_1",
    );

    let _n = _size_1(_x);
    let _i = 1n;
    _whileTrue_2(function () {
      return _ampersand_2(_lessThanSignEqualsSign_2(_i, _n), function () {
        return _f_1(_at_2(_x, _i));
      });
    }, function () {
      return _i = _plusSign_2(_i, 1n);
    });
    return _hyphenMinus_2(_i, 1n);
  },
], [
  ["lexicographicallyLeastRotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBzZWxmLmxleGljb2dyYXBoaWNhbGx5TGVhc3RSb3RhdGlvblN0YXJ0SW5kZXg7CgkJc2VsZi5yb3RhdGVMZWZ0KGkgLSAxKQoJfQ==",
  function (_self) {
    let _i = _lexicographicallyLeastRotationStartIndex_1(_self);
    return _rotateLeft_2(_self, _hyphenMinus_2(_i, 1n));
  },
], [
  ["lexicographicallyLeastRotationStartIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGYgPSBMaXN0KDIgKiBuLCAtMSk7CgkJbGV0IGsgPSAwOwoJCWxldCBiID0geyA6aSB8CgkJCXNlbGZbaSAtIDEgJSBuICsgMV0KCQl9OwoJCTEudG9EbygyICogbiAtIDEpIHsgOmogfAoJCQlsZXQgaSA9IGZbaiAtIGtdOwoJCQl7CgkJCQkoaSAhPSAtMSkgJiB7CgkJCQkJYihqKSAhPSBiKGsgKyBpICsgMSkKCQkJCX0KCQkJfS53aGlsZVRydWUgewoJCQkJYihqKS5wcmVjZWRlcyhiKGsgKyBpICsgMSkpLmlmVHJ1ZSB7CgkJCQkJayA6PSBqIC0gaSAtIDEKCQkJCX07CgkJCQlpIDo9IGZbaSArIDFdCgkJCX07CgkJCSgKCQkJCShpID0gLTEpICYgewoJCQkJCWIoaikgIT0gYihrICsgaSArIDEpCgkJCQl9CgkJCSkuaWYgewoJCQkJYihqKS5wcmVjZWRlcyhiKGsgKyBpICsgMSkpLmlmVHJ1ZSB7CgkJCQkJayA6PSBqCgkJCQl9OwoJCQkJZltqIC0gayArIDFdIDo9IC0xCgkJCX0gewoJCQkJZltqIC0gayArIDFdIDo9IGkgKyAxCgkJCX0KCQl9OwoJCWsgLSAxICUgbiArIDEKCX0=",
  function (_self) {
    let _n = _size_1(_self);
    let _f = _List_2(_asterisk_2(2n, _n), -1n);
    let _k = 0n;
    let _b_1 = function (_i) {
      return _at_2(
        _self,
        _plusSign_2(_percentSign_2(_hyphenMinus_2(_i, 1n), _n), 1n),
      );
    };
    sl.splArityCheck(
      _b_1,
      1,
      "Initializer: _b_1",
    );
    _toDo_3(1n, _hyphenMinus_2(_asterisk_2(2n, _n), 1n), function (_j) {
      let _i = _at_2(_f, _hyphenMinus_2(_j, _k));
      _whileTrue_2(function () {
        return _ampersand_2(_exclamationMarkEqualsSign_2(_i, -1n), function () {
          return _exclamationMarkEqualsSign_2(
            _b_1(_j),
            _b_1(_plusSign_2(_plusSign_2(_k, _i), 1n)),
          );
        });
      }, function () {
        _ifTrue_2(
          _precedes_2(_b_1(_j), _b_1(_plusSign_2(_plusSign_2(_k, _i), 1n))),
          function () {
            return _k = _hyphenMinus_2(_hyphenMinus_2(_j, _i), 1n);
          },
        );
        return _i = _at_2(_f, _plusSign_2(_i, 1n));
      });
      return _if_3(
        _ampersand_2(_equalsSign_2(_i, -1n), function () {
          return _exclamationMarkEqualsSign_2(
            _b_1(_j),
            _b_1(_plusSign_2(_plusSign_2(_k, _i), 1n)),
          );
        }),
        function () {
          _ifTrue_2(
            _precedes_2(_b_1(_j), _b_1(_plusSign_2(_plusSign_2(_k, _i), 1n))),
            function () {
              return _k = _j;
            },
          );
          return _putInPlace_3(
            _f,
            _plusSign_2(_hyphenMinus_2(_j, _k), 1n),
            -1n,
          );
        },
        function () {
          return _putInPlace_3(
            _f,
            _plusSign_2(_hyphenMinus_2(_j, _k), 1n),
            _plusSign_2(_i, 1n),
          );
        },
      );
    });
    return _plusSign_2(_percentSign_2(_hyphenMinus_2(_k, 1n), _n), 1n);
  },
], [
  ["lexicographicallyLeastSquareFreeWord"],
  ["word", "n"],
  "eyA6d29yZCA6biB8CgkJKG4gLSB3b3JkLnNpemUpLnRpbWVzUmVwZWF0IHsKCQkJbGV0IGxldHRlciA9IDA7CgkJCXsgaXNTcXVhcmVGcmVlV29yZEV4dGVuc2lvbih3b3JkLCBsZXR0ZXIpIH0ud2hpbGVGYWxzZSB7CgkJCQlsZXR0ZXIgOj0gbGV0dGVyICsgMQoJCQl9OwoJCQl3b3JkIDo9IHdvcmQgKysgW2xldHRlcl0KCQl9OwoJCXdvcmQKCX0=",
  function (_word, _n) {
    _timesRepeat_2(_hyphenMinus_2(_n, _size_1(_word)), function () {
      let _letter = 0n;
      _whileFalse_2(function () {
        return _isSquareFreeWordExtension_2(_word, _letter);
      }, function () {
        return _letter = _plusSign_2(_letter, 1n);
      });
      return _word = _plusSignPlusSign_2(_word, [_letter]);
    });
    return _word;
  },
], [
  ["linearCombination"],
  ["v", "c"],
  "eyA6diA6YyB8CgkJKGMgKiB2KS5zdW0KCX0=",
  function (_v, _c) {
    return _sum_1(_asterisk_2(_c, _v));
  },
], [
  ["linearIndex"],
  ["shape", "i"],
  "eyA6c2hhcGUgSW50ZWdlclZlY3RvciA6aSBJbnRlZ2VyVmVjdG9yIHwKCQkoaSAtIDFMKS5taXhlZFJhZGl4RGVjb2RlKHNoYXBlKSArIDFMCgl9",
  function (_shape, _i) {
    _shape = _IntegerVector_1(_shape);
    _i = _IntegerVector_1(_i);
    return _plusSign_2(_mixedRadixDecode_2(_hyphenMinus_2(_i, 1n), _shape), 1n);
  },
], [
  ["linearRecurrence"],
  ["kernel", "init", "n"],
  "eyA6a2VybmVsIDppbml0IDpuIHwKCQlsZXQgYW5zd2VyID0gaW5pdC5jb3B5OwoJCWxldCBtID0ga2VybmVsLnNpemU7CgkJbGV0IGQgPSBpbml0LnNpemU7CgkJbGV0IGovMiA9ICgKCQkJa2VybmVsLmlzVmVjdG9yIHwgewoJCQkJaW5pdC5pc1ZlY3RvcgoJCQl9CgkJKS5pZiB7ICogfSB7IGRvdC8yIH07CgkJZC50b0RvKG4gLSAxTCkgeyA6ayB8CgkJCWxldCB6ID0gMEw7CgkJCTFMLnRvRG8obSkgeyA6aSB8CgkJCQl6IDo9IHogKyBqKGtlcm5lbFtpXSwgYW5zd2VyW2sgKyAxTCAtIGldKQoJCQl9OwoJCQlhbnN3ZXIuYWRkISh6KQoJCX07CgkJYW5zd2VyCgl9",
  function (_kernel, _init, _n) {
    let _answer = _copy_1(_init);
    let _m = _size_1(_kernel);
    let _d = _size_1(_init);
    let _j_2 = _if_3(
      _verticalLine_2(_isVector_1(_kernel), function () {
        return _isVector_1(_init);
      }),
      function () {
        return _asterisk_2;
      },
      function () {
        return _dot_2;
      },
    );
    sl.splArityCheck(
      _j_2,
      2,
      "Initializer: _j_2",
    );
    _toDo_3(_d, _hyphenMinus_2(_n, 1n), function (_k) {
      let _z = 0n;
      _toDo_3(1n, _m, function (_i) {
        return _z = _plusSign_2(
          _z,
          _j_2(
            _at_2(_kernel, _i),
            _at_2(_answer, _hyphenMinus_2(_plusSign_2(_k, 1n), _i)),
          ),
        );
      });
      return _addInPlace_2(_answer, _z);
    });
    return _answer;
  },
], [
  ["lyndonWordsDo"],
  ["alphabet", "n", "aFunction/1"],
  "eyA6YWxwaGFiZXQgOm4gOmFGdW5jdGlvbi8xIHwKCQlsZXQgbmV4dFdvcmQgPSB7IDp3IHwKCQkJbGV0IGsgPSAobiAvLyB3LnNpemUpICsgMTsKCQkJbGV0IHggPSAoeyB3IH0gISBrKS5jYXRlbmF0ZS5maXJzdChuKTsKCQkJewoJCQkJeC5zaXplID4gMCAmIHsKCQkJCQl4Lmxhc3QgPSBhbHBoYWJldC5sYXN0CgkJCQl9CgkJCX0ud2hpbGVUcnVlIHsKCQkJCXgucmVtb3ZlTGFzdCEKCQkJfTsKCQkJeC5pc0VtcHR5LmlmRmFsc2UgewoJCQkJbGV0IGkgPSBhbHBoYWJldC5pbmRleE9mKHgubGFzdCkgKyAxOwoJCQkJeFt4LnNpemVdIDo9IGFscGhhYmV0W2ldCgkJCX07CgkJCXgKCQl9OwoJCWxldCB3ID0gW2FscGhhYmV0LmZpcnN0XTsKCQl7CgkJCXcuc2l6ZSA+IDAgJiB7CgkJCQl3LnNpemUgPD0gbgoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlhRnVuY3Rpb24odyk7CgkJCXcgOj0gbmV4dFdvcmQodykKCQl9Cgl9",
  function (_alphabet, _n, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _alphabet, _n, _aFunction_1",
    );

    let _nextWord_1 = function (_w) {
      let _k = _plusSign_2(_solidusSolidus_2(_n, _size_1(_w)), 1n);
      let _x = _first_2(
        _catenate_1(_exclamationMark_2(function () {
          return _w;
        }, _k)),
        _n,
      );
      _whileTrue_2(function () {
        return _ampersand_2(_greaterThanSign_2(_size_1(_x), 0n), function () {
          return _equalsSign_2(_last_1(_x), _last_1(_alphabet));
        });
      }, function () {
        return _removeLastInPlace_1(_x);
      });
      _ifFalse_2(_isEmpty_1(_x), function () {
        let _i = _plusSign_2(_indexOf_2(_alphabet, _last_1(_x)), 1n);
        return _putInPlace_3(_x, _size_1(_x), _at_2(_alphabet, _i));
      });
      return _x;
    };
    sl.splArityCheck(
      _nextWord_1,
      1,
      "Initializer: _nextWord_1",
    );
    let _w = [_first_1(_alphabet)];
    return _whileTrue_2(function () {
      return _ampersand_2(_greaterThanSign_2(_size_1(_w), 0n), function () {
        return _lessThanSignEqualsSign_2(_size_1(_w), _n);
      });
    }, function () {
      _aFunction_1(_w);
      return _w = _nextWord_1(_w);
    });
  },
], [
  ["maxFromTo"],
  ["self", "fromIndex", "toIndex"],
  "eyA6c2VsZiA6ZnJvbUluZGV4IDp0b0luZGV4IHwKCQlsZXQgYW5zd2VyID0gc2VsZltmcm9tSW5kZXhdOwoJCShmcm9tSW5kZXggKyAxKS50b0RvKHRvSW5kZXgpIHsgOmkgfAoJCQlhbnN3ZXIgOj0gbWF4KGFuc3dlciwgc2VsZltpXSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _fromIndex, _toIndex) {
    let _answer = _at_2(_self, _fromIndex);
    _toDo_3(_plusSign_2(_fromIndex, 1n), _toIndex, function (_i) {
      return _answer = _max_2(_answer, _at_2(_self, _i));
    });
    return _answer;
  },
], [
  ["maximumSegmentSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IC1JbmZpbml0eTsKCQlsZXQgY3VycmVudFN1bSA9IDA7CgkJbGV0IGkgPSAxOwoJCWxldCBqID0gMTsKCQlsZXQgYSA9IDE7CgkJc2VsZi53aXRoSW5kZXhEbyB7IDp4IDpiIHwKCQkJKGN1cnJlbnRTdW0gPCAwKS5pZlRydWUgewoJCQkJY3VycmVudFN1bSA6PSAwOwoJCQkJYSA6PSBiCgkJCX07CgkJCWN1cnJlbnRTdW0gOj0gY3VycmVudFN1bSArIHg7CgkJCShjdXJyZW50U3VtID4gYW5zd2VyKS5pZlRydWUgewoJCQkJYW5zd2VyIDo9IGN1cnJlbnRTdW07CgkJCQlpIDo9IGE7CgkJCQlqIDo9IGIKCQkJfQoJCX07CgkJW2Fuc3dlciwgaSwgal0KCX0=",
  function (_self) {
    let _answer = -Infinity;
    let _currentSum = 0n;
    let _i = 1n;
    let _j = 1n;
    let _a = 1n;
    _withIndexDo_2(_self, function (_x, _b) {
      _ifTrue_2(_lessThanSign_2(_currentSum, 0n), function () {
        _currentSum = 0n;
        return _a = _b;
      });
      _currentSum = _plusSign_2(_currentSum, _x);
      return _ifTrue_2(_greaterThanSign_2(_currentSum, _answer), function () {
        _answer = _currentSum;
        _i = _a;
        return _j = _b;
      });
    });
    return [_answer, _i, _j];
  },
], [
  ["meshGrid"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IG0gPSB5LnNpemU7CgkJbGV0IG4gPSB4LnNpemU7CgkJWwoJCQlMaXN0KG0sIHguTGlzdCksCgkJCUxpc3QobiwgeS5MaXN0KS50cmFuc3Bvc2UKCQldCgl9",
  function (_x, _y) {
    let _m = _size_1(_y);
    let _n = _size_1(_x);
    return [_List_2(_m, _List_1(_x)), _transpose_1(_List_2(_n, _List_1(_y)))];
  },
], [
  ["middle"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCWxldCBpID0gc2VsZi5zaXplIC8vIDIgKyAxOwoJCWxldCBqID0gY291bnQgLy8gMjsKCQlsZXQgayA9IGkgLSBqOwoJCXNlbGYuY29weUZyb21UbyhrLCBrICsgY291bnQgLSAxKQoJfQ==",
  function (_self, _count) {
    let _i = _plusSign_2(_solidusSolidus_2(_size_1(_self), 2n), 1n);
    let _j = _solidusSolidus_2(_count, 2n);
    let _k = _hyphenMinus_2(_i, _j);
    return _copyFromTo_3(
      _self,
      _k,
      _hyphenMinus_2(_plusSign_2(_k, _count), 1n),
    );
  },
], [
  ["middle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZltzZWxmLnNpemUgLy8gMiArIDFdCgl9",
  function (_self) {
    return _at_2(_self, _plusSign_2(_solidusSolidus_2(_size_1(_self), 2n), 1n));
  },
], [
  ["minimumDifference"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taW5pbXVtRGlmZmVyZW5jZUJ5KGlkZW50aXR5LzEpCgl9",
  function (_self) {
    return _minimumDifferenceBy_2(_self, _identity_1);
  },
], [
  ["minimumDifferenceBy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBJbmZpbml0eTsKCQlzZWxmLmFkamFjZW50UGFpcnNEbyB7IDpwIDpxIHwKCQkJYW5zd2VyIDo9IGFuc3dlci5taW4oYUZ1bmN0aW9uKHEpIC0gYUZ1bmN0aW9uKHApKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = Infinity;
    _adjacentPairsDo_2(_self, function (_p, _q) {
      return _answer = _min_2(
        _answer,
        _hyphenMinus_2(_aFunction_1(_q), _aFunction_1(_p)),
      );
    });
    return _answer;
  },
], [
  ["mirror"],
  ["self", "m", "n"],
  "eyA6c2VsZiA6bSA6biB8CgkJc2VsZiArKyBzZWxmLmNvcHlGcm9tVG8obiArIDEsIHNlbGYuc2l6ZSAtIG0pLnJldmVyc2UKCX0=",
  function (_self, _m, _n) {
    return _plusSignPlusSign_2(
      _self,
      _reverse_1(
        _copyFromTo_3(
          _self,
          _plusSign_2(_n, 1n),
          _hyphenMinus_2(_size_1(_self), _m),
        ),
      ),
    );
  },
], [
  ["movingAverage"],
  ["x", "rOrW"],
  "eyA6eCA6ck9yVyB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBbciwgd10gPSByT3JXLmlzTGlzdC5pZiB7IFtyT3JXLnNpemUsIHJPclddIH0geyBbck9yVywgTGlzdChyT3JXLCAxKV0gfTsKCQlsZXQgd1N1bSA9IHcuc3VtOwoJCTEudG9Ebyh4LnNpemUgLSByICsgMSkgeyA6aSB8CgkJCWxldCBuID0gMDsKCQkJMS50b0RvKHIpIHsgOmogfAoJCQkJbiA6PSBuICsgKHhbaSArIGogLSAxXSAqIHdbal0pCgkJCX07CgkJCWFuc3dlci5hZGQhKG4gLyB3U3VtKQoJCX07CgkJYW5zd2VyCgl9",
  function (_x, _rOrW) {
    let _answer = [];
    let __SplVar4 = _assertIsOfSize_2(
      _if_3(_isList_1(_rOrW), function () {
        return [_size_1(_rOrW), _rOrW];
      }, function () {
        return [_rOrW, _List_2(_rOrW, 1n)];
      }),
      2n,
    );
    let _r = _at_2(__SplVar4, 1n);
    let _w = _at_2(__SplVar4, 2n);
    let _wSum = _sum_1(_w);
    _toDo_3(
      1n,
      _plusSign_2(_hyphenMinus_2(_size_1(_x), _r), 1n),
      function (_i) {
        let _n = 0n;
        _toDo_3(1n, _r, function (_j) {
          return _n = _plusSign_2(
            _n,
            _asterisk_2(
              _at_2(_x, _hyphenMinus_2(_plusSign_2(_i, _j), 1n)),
              _at_2(_w, _j),
            ),
          );
        });
        return _addInPlace_2(_answer, _solidus_2(_n, _wSum));
      },
    );
    return _answer;
  },
], [
  ["movingMedian"],
  ["self", "windowSize"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSB8CgkJbWVkaWFuLzEubW92aW5nTWFwKHNlbGYsIHdpbmRvd1NpemUpCgl9",
  function (_self, _windowSize) {
    return _movingMap_3(_median_1, _self, _windowSize);
  },
], [
  ["movingSum"],
  ["self", "windowSize"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSB8CgkJc3VtLzEubW92aW5nTWFwKHNlbGYsIHdpbmRvd1NpemUpCgl9",
  function (_self, _windowSize) {
    return _movingMap_3(_sum_1, _self, _windowSize);
  },
], [
  ["norm"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJKHNlbGYuYWJzIF4gcCkuc3VtIF4gKDEgLyBwKQoJfQ==",
  function (_self, _p) {
    return _circumflexAccent_2(
      _sum_1(_circumflexAccent_2(_abs_1(_self), _p)),
      _solidus_2(1n, _p),
    );
  },
], [
  ["norm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kb3RQcm9kdWN0KHNlbGYuY29uanVnYXRlKS5zcXJ0Cgl9",
  function (_self) {
    return _sqrt_1(_dotProduct_2(_self, _conjugate_1(_self)));
  },
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm5vcm07CgkJbi5pc1ZlcnlDbG9zZSgwKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZiAvIG4KCQl9Cgl9",
  function (_self) {
    let _n = _norm_1(_self);
    return _if_3(_isVeryClose_2(_n, 0n), function () {
      return _self;
    }, function () {
      return _solidus_2(_self, _n);
    });
  },
], [
  ["nubCumulatively"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgc2VlbiA9IGNvbXBhcmF0b3IvMi5jb21wYXJhdG9yVG9TZXRPckxpc3Q7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnNlbGVjdCB7IDppdGVtIHwKCQkJCXNlZW4uaW5jbHVkZXMoaXRlbSkuaWYgewoJCQkJCWZhbHNlCgkJCQl9IHsKCQkJCQlzZWVuLmFkZCEoaXRlbSk7CgkJCQkJdHJ1ZQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    let _seen = _comparatorToSetOrList_1(_comparator_2);
    return _collect_2(_self, function (_each) {
      return _select_2(_each, function (_item) {
        return _if_3(_includes_2(_seen, _item), function () {
          return false;
        }, function () {
          _addInPlace_2(_seen, _item);
          return true;
        });
      });
    });
  },
], [
  ["nubSieve"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgc2VlbiA9IGNvbXBhcmF0b3IvMi5jb21wYXJhdG9yVG9TZXRPckxpc3Q7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWVuLmluY2x1ZGVzKGVhY2gpLmlmIHsKCQkJCWZhbHNlCgkJCX0gewoJCQkJc2Vlbi5hZGQhKGVhY2gpOwoJCQkJdHJ1ZQoJCQl9CgkJfQoJfQ==",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    let _seen = _comparatorToSetOrList_1(_comparator_2);
    return _collect_2(_self, function (_each) {
      return _if_3(_includes_2(_seen, _each), function () {
        return false;
      }, function () {
        _addInPlace_2(_seen, _each);
        return true;
      });
    });
  },
], [
  ["occurrencesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCB0YWxseSA9IDBMOwoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJKHNlbGZbaW5kZXhdID0gYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCQl0YWxseSA6PSB0YWxseSArIDFMCgkJCX0KCQl9OwoJCXRhbGx5Cgl9",
  function (_self, _anObject) {
    let _tally = 0n;
    _indicesDo_2(_self, function (_index) {
      return _ifTrue_2(
        _equalsSign_2(_at_2(_self, _index), _anObject),
        function () {
          return _tally = _plusSign_2(_tally, 1n);
        },
      );
    });
    return _tally;
  },
], [
  ["orderedDifferences"],
  ["a", "d"],
  "eyA6YSA6ZCB8CgkJbGV0IGsgPSBhLnNpemU7CgkJKDEgKyBkKS50b0NvbGxlY3QoaykgeyA6aSB8CgkJCTEudG9Db2xsZWN0KGkgLSBkKSB7IDpqIHwKCQkJCWFbaV0gLSBhW2pdCgkJCX0KCQl9Cgl9",
  function (_a, _d) {
    let _k = _size_1(_a);
    return _toCollect_3(_plusSign_2(1n, _d), _k, function (_i) {
      return _toCollect_3(1n, _hyphenMinus_2(_i, _d), function (_j) {
        return _hyphenMinus_2(_at_2(_a, _i), _at_2(_a, _j));
      });
    });
  },
], [
  ["orderedDifferences"],
  ["a"],
  "eyA6YSB8CgkJYS5vcmRlcmVkRGlmZmVyZW5jZXMoMSkKCX0=",
  function (_a) {
    return _orderedDifferences_2(_a, 1n);
  },
], [
  ["outerProduct"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCW91dGVyKCosIHNlbGYsIGFMaXN0KQoJfQ==",
  function (_self, _aList) {
    return _outer_3(_asterisk_2, _self, _aList);
  },
], [
  ["padLeftAndRight"],
  ["self", "anInteger", "anObject"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphbk9iamVjdCB8CgkJKHNlbGYuc2l6ZSA+PSBhbkludGVnZXIpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlsZXQgaSA9IGFuSW50ZWdlciAtIHNlbGYuc2l6ZTsKCQkJbGV0IGogPSBpIC8vIDI7CgkJCWxldCBrID0gaSAtIGo7CgkJCUxpc3QoaiwgYW5PYmplY3QpICsrIHNlbGYgKysgTGlzdChrLCBhbk9iamVjdCkKCQl9Cgl9",
  function (_self, _anInteger, _anObject) {
    return _if_3(
      _greaterThanSignEqualsSign_2(_size_1(_self), _anInteger),
      function () {
        return _self;
      },
      function () {
        let _i = _hyphenMinus_2(_anInteger, _size_1(_self));
        let _j = _solidusSolidus_2(_i, 2n);
        let _k = _hyphenMinus_2(_i, _j);
        return _plusSignPlusSign_2(
          _plusSignPlusSign_2(_List_2(_j, _anObject), _self),
          _List_2(_k, _anObject),
        );
      },
    );
  },
], [
  ["pairsCollect"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTEudG8oc2VsZi5zaXplIC8vIDIpLmNvbGxlY3QgeyA6aW5kZXggfAoJCQlhRnVuY3Rpb24oc2VsZlsyICogaW5kZXggLSAxXSwgc2VsZlsyICogaW5kZXhdKQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _collect_2(
      _to_2(1n, _solidusSolidus_2(_size_1(_self), 2n)),
      function (_index) {
        return _aFunction_2(
          _at_2(_self, _hyphenMinus_2(_asterisk_2(2n, _index), 1n)),
          _at_2(_self, _asterisk_2(2n, _index)),
        );
      },
    );
  },
], [
  ["pairsDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTEudG9EbyhzZWxmLnNpemUgLy8gMikgeyA6aW5kZXggfAoJCQlhRnVuY3Rpb24oc2VsZlsyICogaW5kZXggLSAxXSwgc2VsZlsyICogaW5kZXhdKQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _toDo_3(
      1n,
      _solidusSolidus_2(_size_1(_self), 2n),
      function (_index) {
        return _aFunction_2(
          _at_2(_self, _hyphenMinus_2(_asterisk_2(2n, _index), 1n)),
          _at_2(_self, _asterisk_2(2n, _index)),
        );
      },
    );
  },
], [
  ["pairwiseSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJKG4gPD0gMTI4KS5pZiB7CgkJCXNlbGYuc3VtCgkJfSB7CgkJCWxldCBtID0gKG4gLyAyKS5mbG9vcjsKCQkJTGlzdFZpZXcoc2VsZiwgMSwgbSwgMSkucGFpcndpc2VTdW0KCQkJKwoJCQlMaXN0VmlldyhzZWxmLCBtICsgMSwgbiwgMSkucGFpcndpc2VTdW0KCQl9Cgl9",
  function (_self) {
    let _n = _size_1(_self);
    return _if_3(_lessThanSignEqualsSign_2(_n, 128n), function () {
      return _sum_1(_self);
    }, function () {
      let _m = _floor_1(_solidus_2(_n, 2n));
      return _plusSign_2(
        _pairwiseSum_1(_ListView_4(_self, 1n, _m, 1n)),
        _pairwiseSum_1(_ListView_4(_self, _plusSign_2(_m, 1n), _n, 1n)),
      );
    });
  },
], [
  ["part"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJbGV0IGsgPSBpbmRpY2VzLnNpemU7CgkJbGV0IGkgPSBpbmRpY2VzWzFdOwoJCWxldCBhID0gaS5wYXJ0SW5kZXgoc2VsZik7CgkJKGsgPSAxKS5pZiB7CgkJCWEKCQl9IHsKCQkJbGV0IGogPSBpbmRpY2VzLmFsbEJ1dEZpcnN0OwoJCQlpLmlzQ29sbGVjdGlvbi5pZiB7CgkJCQlhLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJZWFjaC5wYXJ0KGopCgkJCQl9CgkJCX0gewoJCQkJYS5wYXJ0KGopCgkJCX0KCQl9Cgl9",
  function (_self, _indices) {
    let _k = _size_1(_indices);
    let _i = _at_2(_indices, 1n);
    let _a = _partIndex_2(_i, _self);
    return _if_3(_equalsSign_2(_k, 1n), function () {
      return _a;
    }, function () {
      let _j = _allButFirst_1(_indices);
      return _if_3(_isCollection_1(_i), function () {
        return _collect_2(_a, function (_each) {
          return _part_2(_each, _j);
        });
      }, function () {
        return _part_2(_a, _j);
      });
    });
  },
], [
  ["partIndex"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hdEFsbFN5bW1ldHJpY2FsKHNlbGYpCgl9",
  function (_self, _operand) {
    return _atAllSymmetrical_2(_operand, _self);
  },
], [
  ["partition"],
  ["self", "windowSize", "stepSize"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSA6c3RlcFNpemUgfAoJCXNlbGYucGFydGl0aW9uQ29sbGVjdCh3aW5kb3dTaXplLCBzdGVwU2l6ZSwgY29weS8xKQoJfQ==",
  function (_self, _windowSize, _stepSize) {
    return _partitionCollect_4(_self, _windowSize, _stepSize, _copy_1);
  },
], [
  ["partition"],
  ["self", "windowSize"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSB8CgkJc2VsZi5wYXJ0aXRpb24od2luZG93U2l6ZSwgd2luZG93U2l6ZSkKCX0=",
  function (_self, _windowSize) {
    return _partition_3(_self, _windowSize, _windowSize);
  },
], [
  ["partitionCollect"],
  ["self", "windowSize", "stepSize", "aFunction/1"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSA6c3RlcFNpemUgOmFGdW5jdGlvbi8xIHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5wYXJ0aXRpb25Ebyh3aW5kb3dTaXplLCBzdGVwU2l6ZSkgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGFGdW5jdGlvbihlYWNoKSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _windowSize, _stepSize, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _windowSize, _stepSize, _aFunction_1",
    );

    let _answer = [];
    _partitionDo_4(_self, _windowSize, _stepSize, function (_each) {
      return _addInPlace_2(_answer, _aFunction_1(_each));
    });
    return _answer;
  },
], [
  ["partitionDo"],
  ["self", "windowSize", "stepSize", "aFunction/1"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSA6c3RlcFNpemUgOmFGdW5jdGlvbi8xIHwKCQkod2luZG93U2l6ZSA8PSBzZWxmLnNpemUpLmlmVHJ1ZSB7CgkJCSh3aW5kb3dTaXplID0gMCkuaWYgewoJCQkJYUZ1bmN0aW9uKFtdKQoJCQl9IHsKCQkJCWxldCBhbnN3ZXIgPSBMaXN0KHdpbmRvd1NpemUsIG5pbCk7CgkJCQkxLnRvQnlEbyhzZWxmLnNpemUgLSB3aW5kb3dTaXplICsgMSwgc3RlcFNpemUpIHsgOmluZGV4IHwKCQkJCQlzZWxmLmNvcHlGcm9tVG9JbnRvKGluZGV4LCBpbmRleCArIHdpbmRvd1NpemUgLSAxLCBhbnN3ZXIpOwoJCQkJCWFGdW5jdGlvbihhbnN3ZXIpCgkJCQl9CgkJCX0KCQl9OwoJCW5pbAoJfQ==",
  function (_self, _windowSize, _stepSize, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _windowSize, _stepSize, _aFunction_1",
    );

    _ifTrue_2(
      _lessThanSignEqualsSign_2(_windowSize, _size_1(_self)),
      function () {
        return _if_3(_equalsSign_2(_windowSize, 0n), function () {
          return _aFunction_1([]);
        }, function () {
          let _answer = _List_2(_windowSize, null);
          return _toByDo_4(
            1n,
            _plusSign_2(_hyphenMinus_2(_size_1(_self), _windowSize), 1n),
            _stepSize,
            function (_index) {
              _copyFromToInto_4(
                _self,
                _index,
                _hyphenMinus_2(_plusSign_2(_index, _windowSize), 1n),
                _answer,
              );
              return _aFunction_1(_answer);
            },
          );
        });
      },
    );
    return null;
  },
], [
  ["periodicFunction"],
  ["a", "d"],
  "eyA6YSA6ZCB8CgkJbGV0IGsgPSBhLnNpemU7CgkJeyA6biB8CgkJCWFbKG4gLSBkICsgMSkubW9kKGssIDEpXQoJCX0KCX0=",
  function (_a, _d) {
    let _k = _size_1(_a);
    return function (_n) {
      return _at_2(_a, _mod_3(_plusSign_2(_hyphenMinus_2(_n, _d), 1n), _k, 1n));
    };
  },
], [
  ["periodicFunction"],
  ["a"],
  "eyA6YSB8CgkJYS5wZXJpb2RpY0Z1bmN0aW9uKDEpCgl9",
  function (_a) {
    return _periodicFunction_2(_a, 1n);
  },
], [
  ["pick"],
  ["self", "aList", "anObject"],
  "eyA6c2VsZiA6YUxpc3QgOmFuT2JqZWN0IHwKCQkoc2VsZi5kZXB0aCA+IDIpLmlmIHsKCQkJc2VsZi53aXRoQ29sbGVjdChhTGlzdCkgeyA6aSA6aiB8CgkJCQlpLnBpY2soaiwgYW5PYmplY3QpCgkJCX0KCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQlzZWxmLndpdGhEbyhhTGlzdCkgeyA6aSA6aiB8CgkJCQkoaiA9IGFuT2JqZWN0KS5pZlRydWUgewoJCQkJCWFuc3dlci5hZGQhKGkpCgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _aList, _anObject) {
    return _if_3(_greaterThanSign_2(_depth_1(_self), 2n), function () {
      return _withCollect_3(_self, _aList, function (_i, _j) {
        return _pick_3(_i, _j, _anObject);
      });
    }, function () {
      let _answer = [];
      _withDo_3(_self, _aList, function (_i, _j) {
        return _ifTrue_2(_equalsSign_2(_j, _anObject), function () {
          return _addInPlace_2(_answer, _i);
        });
      });
      return _answer;
    });
  },
], [
  ["pinnedIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCShpbmRleCA8IDEpLmlmIHsKCQkJMQoJCX0gewoJCQkoaW5kZXggPiBzZWxmLnNpemUpLmlmIHsKCQkJCXNlbGYuc2l6ZQoJCQl9IHsKCQkJCWluZGV4CgkJCX0KCQl9Cgl9",
  function (_self, _index) {
    return _if_3(_lessThanSign_2(_index, 1n), function () {
      return 1n;
    }, function () {
      return _if_3(_greaterThanSign_2(_index, _size_1(_self)), function () {
        return _size_1(_self);
      }, function () {
        return _index;
      });
    });
  },
], [
  ["prefixProduct"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuKCopCgl9",
  function (_self) {
    return _scan_2(_self, _asterisk_2);
  },
], [
  ["prefixSum"],
  ["self", "x0"],
  "eyA6c2VsZiA6eDAgfAoJCXNlbGYuc2NhbkxlZnQoKywgeDApCgl9",
  function (_self, _x0) {
    return _scanLeft_3(_self, _plusSign_2, _x0);
  },
], [
  ["prefixSum", "accumulate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuKCspCgl9",
  function (_self) {
    return _scan_2(_self, _plusSign_2);
  },
], [
  ["prefixes"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYucHJlZml4ZXNEbyB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = [];
    _prefixesDo_2(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["prefixesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTEudG9EbyhzZWxmLnNpemUpIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oc2VsZi5jb3B5RnJvbVRvKDEsIGVhY2gpKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _toDo_3(1n, _size_1(_self), function (_each) {
      return _aFunction_1(_copyFromTo_3(_self, 1n, _each));
    });
  },
], [
  ["projection"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IHcgPSB2LmNvbmp1Z2F0ZTsKCQl1LmRvdCh3KSAvIHYuZG90KHcpICogdgoJfQ==",
  function (_u, _v) {
    let _w = _conjugate_1(_v);
    return _asterisk_2(_solidus_2(_dot_2(_u, _w), _dot_2(_v, _w)), _v);
  },
], [
  ["putPinInPlace"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQlzZWxmLnB1dCEoc2VsZi5waW5uZWRJbmRleChpbmRleCksIHZhbHVlKQoJfQ==",
  function (_self, _index, _value) {
    return _putInPlace_3(_self, _pinnedIndex_2(_self, _index), _value);
  },
], [
  ["putWrapInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQlsZXQgayA9IGluZGV4LndyYXBFeGNsdXNpdmUoMSwgc2VsZi5zaXplICsgMSk7CgkJc2VsZltrXSA6PSBhbk9iamVjdAoJfQ==",
  function (_self, _index, _anObject) {
    let _k = _wrapExclusive_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
    return _putInPlace_3(_self, _k, _anObject);
  },
], [
  ["randomChoice"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCXsKCQkJbGV0IGkgPSByLm5leHRSYW5kb21JbnRlZ2VyKDFMLCBrKTsKCQkJc2VsZltpXQoJCX0gISBzaGFwZQoJfQ==",
  function (_self, _r, _shape) {
    let _k = _size_1(_self);
    return _exclamationMark_2(function () {
      let _i = _nextRandomInteger_3(_r, 1n, _k);
      return _at_2(_self, _i);
    }, _shape);
  },
], [
  ["ratios"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJ0aXRpb24oMiwgMSkuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaFsyXSAvIGVhY2hbMV0KCQl9Cgl9",
  function (_self) {
    return _collect_2(_partition_3(_self, 2n, 1n), function (_each) {
      return _solidus_2(_at_2(_each, 2n), _at_2(_each, 1n));
    });
  },
], [
  ["repeat"],
  ["s", "n", "m"],
  "eyA6cyA6biA6bSB8CgkJbGV0IGsgPSBzLnNpemU7CgkJbGV0IHEgPSBtIC8vIGs7CgkJbGV0IHIgPSBtIFxcIGs7CgkJKAoJCQlbc10ucmVwbGljYXRlKHEpICsrIFtzLnRha2UocildCgkJKS5jYXRlbmF0ZQoJfQ==",
  function (_s, _n, _m) {
    let _k = _size_1(_s);
    let _q = _solidusSolidus_2(_m, _k);
    let _r = _reverseSolidusReverseSolidus_2(_m, _k);
    return _catenate_1(
      _plusSignPlusSign_2(_replicate_2([_s], _q), [_take_2(_s, _r)]),
    );
  },
], [
  ["repeat"],
  ["s", "n"],
  "eyA6cyA6biB8CgkJW3NdLnJlcGxpY2F0ZShuKS5jYXRlbmF0ZQoJfQ==",
  function (_s, _n) {
    return _catenate_1(_replicate_2([_s], _n));
  },
], [
  ["replaceAllWithInPlace"],
  ["self", "oldObject", "newObject"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDpuZXdPYmplY3QgfAoJCWxldCBpbmRleCA9IDBMOwoJCXsKCQkJaW5kZXggOj0gc2VsZi5pbmRleE9mU3RhcnRpbmdBdEJ5KG9sZE9iamVjdCwgaW5kZXggKyAxTCwgaXNFcXVhbC8yKTsKCQkJaW5kZXggPSAwTAoJCX0ud2hpbGVGYWxzZSB7CgkJCXNlbGZbaW5kZXhdIDo9IG5ld09iamVjdAoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _oldObject, _newObject) {
    let _index = 0n;
    _whileFalse_2(function () {
      _index = _indexOfStartingAtBy_4(
        _self,
        _oldObject,
        _plusSign_2(_index, 1n),
        _isEqual_2,
      );
      return _equalsSign_2(_index, 0n);
    }, function () {
      return _putInPlace_3(_self, _index, _newObject);
    });
    return _self;
  },
], [
  ["replaceFromToWithInPlace"],
  ["self", "start", "stop", "replacement"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOnJlcGxhY2VtZW50IHwKCQkocmVwbGFjZW1lbnQuc2l6ZSA9IChzdG9wIC0gc3RhcnQgKyAxTCkpLmlmIHsKCQkJc2VsZi5yZXBsYWNlRnJvbVRvV2l0aFN0YXJ0aW5nQXQhKHN0YXJ0LCBzdG9wLCByZXBsYWNlbWVudCwgMUwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BTZXF1ZW5jZT4+IHJlcGxhY2VGcm9tVG9XaXRoITogc2l6ZSBvZiByZXBsYWNlbWVudCBkb2VzIG5vdCBtYXRjaCcpCgkJfQoJfQ==",
  function (_self, _start, _stop, _replacement) {
    return _if_3(
      _equalsSign_2(
        _size_1(_replacement),
        _plusSign_2(_hyphenMinus_2(_stop, _start), 1n),
      ),
      function () {
        return _replaceFromToWithStartingAtInPlace_5(
          _self,
          _start,
          _stop,
          _replacement,
          1n,
        );
      },
      function () {
        return _error_2(
          _self,
          "@Sequence>> replaceFromToWith!: size of replacement does not match",
        );
      },
    );
  },
], [
  ["replaceFromToWithStartingAtInPlace"],
  ["self", "start", "stop", "replacement", "replacementStart"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOnJlcGxhY2VtZW50IDpyZXBsYWNlbWVudFN0YXJ0IHwKCQlsZXQgcmVwbGFjZW1lbnRPZmZzZXQgPSByZXBsYWNlbWVudFN0YXJ0IC0gc3RhcnQ7CgkJbGV0IGluZGV4ID0gc3RhcnQ7CgkJewoJCQlpbmRleCA8PSBzdG9wCgkJfS53aGlsZVRydWUgewoJCQlzZWxmW2luZGV4XSA6PSByZXBsYWNlbWVudFtyZXBsYWNlbWVudE9mZnNldCArIGluZGV4XTsKCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _start, _stop, _replacement, _replacementStart) {
    let _replacementOffset = _hyphenMinus_2(_replacementStart, _start);
    let _index = _start;
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_index, _stop);
    }, function () {
      _putInPlace_3(
        _self,
        _index,
        _at_2(_replacement, _plusSign_2(_replacementOffset, _index)),
      );
      return _index = _plusSign_2(_index, 1n);
    });
    return _self;
  },
], [
  ["replicate"],
  ["items", "counts", "aFunction/1"],
  "eyA6aXRlbXMgOmNvdW50cyA6YUZ1bmN0aW9uLzEgfAoJCWxldCBrID0gaXRlbXMuc2l6ZTsKCQljb3VudHMuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmVHJ1ZSB7CgkJCWNvdW50cyA6PSBMaXN0KGssIGNvdW50cykKCQl9OwoJCShjb3VudHMuc2l6ZSAhPSBrKS5pZiB7CgkJCWNvdW50cy5lcnJvcignQFNlcXVlbmNlPj5yZXBsaWNhdGU6IGNvdW50cyBub3Qgb2YgY29ycmVjdCBzaXplJykKCQl9IHsKCQkJbGV0IGFuc3dlclNpemUgPSBjb3VudHMuc3VtOwoJCQlsZXQgYW5zd2VyID0gaXRlbXMubmV3T2ZTaXplKGFuc3dlclNpemUpOwoJCQlsZXQgYW5zd2VySW5kZXggPSAxOwoJCQkxLnRvRG8oaXRlbXMuc2l6ZSkgeyA6aW5kZXggfAoJCQkJbGV0IGVudHJ5ID0gYUZ1bmN0aW9uKGl0ZW1zW2luZGV4XSk7CgkJCQljb3VudHNbaW5kZXhdLnRpbWVzUmVwZWF0IHsKCQkJCQlhbnN3ZXJbYW5zd2VySW5kZXhdIDo9IGVudHJ5OwoJCQkJCWFuc3dlckluZGV4IDo9IGFuc3dlckluZGV4ICsgMQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_items, _counts, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _items, _counts, _aFunction_1",
    );

    let _k = _size_1(_items);
    _ifTrue_2(_isIntegerValuedNumber_1(_counts), function () {
      return _counts = _List_2(_k, _counts);
    });
    return _if_3(
      _exclamationMarkEqualsSign_2(_size_1(_counts), _k),
      function () {
        return _error_2(
          _counts,
          "@Sequence>>replicate: counts not of correct size",
        );
      },
      function () {
        let _answerSize = _sum_1(_counts);
        let _answer = _newOfSize_2(_items, _answerSize);
        let _answerIndex = 1n;
        _toDo_3(1n, _size_1(_items), function (_index) {
          let _entry = _aFunction_1(_at_2(_items, _index));
          return _timesRepeat_2(_at_2(_counts, _index), function () {
            _putInPlace_3(_answer, _answerIndex, _entry);
            return _answerIndex = _plusSign_2(_answerIndex, 1n);
          });
        });
        return _answer;
      },
    );
  },
], [
  ["replicate", "numberSign"],
  ["items", "counts"],
  "eyA6aXRlbXMgOmNvdW50cyB8CgkJaXRlbXMucmVwbGljYXRlKGNvdW50cywgaWRlbnRpdHkvMSkKCX0=",
  function (_items, _counts) {
    return _replicate_3(_items, _counts, _identity_1);
  },
], [
  ["reverse"],
  ["self", "level"],
  "eyA6c2VsZiA6bGV2ZWwgfAoJCShsZXZlbCA8PSAxTCkuaWYgewoJCQlsZXQgYW5zd2VyID0gc2VsZi5uZXdPZlNpemUoc2VsZi5zaXplKTsKCQkJbGV0IGZyb21JbmRleCA9IHNlbGYuc2l6ZSArIDFMOwoJCQlzZWxmLmluZGljZXNEbyB7IDp0b0luZGV4IHwKCQkJCWFuc3dlclt0b0luZGV4XSA6PSBzZWxmW2Zyb21JbmRleCAtIDFMXTsKCQkJCWZyb21JbmRleCA6PSBmcm9tSW5kZXggLSAxTAoJCQl9OwoJCQlhbnN3ZXIKCQl9IHsKCQkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5yZXZlcnNlKGxldmVsIC0gMUwpCgkJCX0KCQl9Cgl9",
  function (_self, _level) {
    return _if_3(_lessThanSignEqualsSign_2(_level, 1n), function () {
      let _answer = _newOfSize_2(_self, _size_1(_self));
      let _fromIndex = _plusSign_2(_size_1(_self), 1n);
      _indicesDo_2(_self, function (_toIndex) {
        _putInPlace_3(
          _answer,
          _toIndex,
          _at_2(_self, _hyphenMinus_2(_fromIndex, 1n)),
        );
        return _fromIndex = _hyphenMinus_2(_fromIndex, 1n);
      });
      return _answer;
    }, function () {
      return _collect_2(_self, function (_each) {
        return _reverse_2(_each, _hyphenMinus_2(_level, 1n));
      });
    });
  },
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXZlcnNlKDFMKQoJfQ==",
  function (_self) {
    return _reverse_2(_self, 1n);
  },
], [
  ["reverseDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc2l6ZS50b0J5RG8oMUwsIC0xTCkgeyA6aW5kZXggfAoJCQlhRnVuY3Rpb24oc2VsZltpbmRleF0pCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _toByDo_4(_size_1(_self), 1n, -1n, function (_index) {
      return _aFunction_1(_at_2(_self, _index));
    });
  },
], [
  ["reverseWithDo"],
  ["self", "aList", "aFunction/2"],
  "eyA6c2VsZiA6YUxpc3QgOmFGdW5jdGlvbi8yIHwKCQkoc2VsZi5zaXplICE9IGFMaXN0LnNpemUpLmlmIHsKCQkJc2VsZi5lcnJvcignQFNlcXVlbmNlPj4gcmV2ZXJzZVdpdGhEbzogdW5lcXVhbCBzaXplJykKCQl9IHsKCQkJc2VsZi5zaXplLnRvQnlEbygxTCwgLTFMKSB7IDppbmRleCB8CgkJCQlhRnVuY3Rpb24oc2VsZltpbmRleF0sIGFMaXN0W2luZGV4XSkKCQkJfQoJCX0KCX0=",
  function (_self, _aList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aList, _aFunction_2",
    );

    return _if_3(
      _exclamationMarkEqualsSign_2(_size_1(_self), _size_1(_aList)),
      function () {
        return _error_2(_self, "@Sequence>> reverseWithDo: unequal size");
      },
      function () {
        return _toByDo_4(_size_1(_self), 1n, -1n, function (_index) {
          return _aFunction_2(_at_2(_self, _index), _at_2(_aList, _index));
        });
      },
    );
  },
], [
  ["riffle"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBtID0gc2VsZi5zaXplOwoJCShtIDwgMikuaWYgewoJCQlzZWxmCgkJfSB7CgkJCWFuT2JqZWN0LmlzU2VxdWVuY2UuaWYgewoJCQkJbGV0IG4gPSBhbk9iamVjdC5zaXplOwoJCQkJKG4gPiBtKS5pZiB7CgkJCQkJc2VsZi5lcnJvcigncmlmZmxlOiB0b28gbWFueSBpdGVtcyB0byBpbnNlcnQnKQoJCQkJfSB7CgkJCQkJbGV0IGFuc3dlciA9IFtdOwoJCQkJCTEudG9EbyhtIC0gMSkgeyA6aSB8CgkJCQkJCWFuc3dlci5hZGQhKHNlbGZbaV0pOwoJCQkJCQlhbnN3ZXIuYWRkIShhbk9iamVjdC5hdFdyYXAoaSkpCgkJCQkJfTsKCQkJCQlhbnN3ZXIuYWRkIShzZWxmW21dKTsKCQkJCQkobiA9IG0pLmlmVHJ1ZSB7CgkJCQkJCWFuc3dlci5hZGQhKGFuT2JqZWN0W25dKQoJCQkJCX07CgkJCQkJYW5zd2VyCgkJCQl9CgkJCX0gewoJCQkJc2VsZi5pbnRlcnNwZXJzZShhbk9iamVjdCkKCQkJfQoJCX0KCX0=",
  function (_self, _anObject) {
    let _m = _size_1(_self);
    return _if_3(_lessThanSign_2(_m, 2n), function () {
      return _self;
    }, function () {
      return _if_3(_isSequence_1(_anObject), function () {
        let _n = _size_1(_anObject);
        return _if_3(_greaterThanSign_2(_n, _m), function () {
          return _error_2(_self, "riffle: too many items to insert");
        }, function () {
          let _answer = [];
          _toDo_3(1n, _hyphenMinus_2(_m, 1n), function (_i) {
            _addInPlace_2(_answer, _at_2(_self, _i));
            return _addInPlace_2(_answer, _atWrap_2(_anObject, _i));
          });
          _addInPlace_2(_answer, _at_2(_self, _m));
          _ifTrue_2(_equalsSign_2(_n, _m), function () {
            return _addInPlace_2(_answer, _at_2(_anObject, _n));
          });
          return _answer;
        });
      }, function () {
        return _intersperse_2(_self, _anObject);
      });
    });
  },
], [
  ["rotate"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnJvdGF0ZVJpZ2h0KGFuSW50ZWdlcikKCX0=",
  function (_self, _anInteger) {
    return _rotateRight_2(_self, _anInteger);
  },
], [
  ["rotateLeft"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgbiA9IGFuSW50ZWdlciAlIHNlbGYuc2l6ZTsKCQkobiA9IDApLmlmIHsKCQkJc2VsZgoJCX0gewoJCQkoMSArIG4pLnRvQXNDb2xsZWN0KHNlbGYuc2l6ZSArIG4sIHNlbGYpIHsgOmluZGV4IHwKCQkJCXNlbGYuYXRXcmFwKGluZGV4KQoJCQl9CgkJfQoJfQ==",
  function (_self, _anInteger) {
    let _n = _percentSign_2(_anInteger, _size_1(_self));
    return _if_3(_equalsSign_2(_n, 0n), function () {
      return _self;
    }, function () {
      return _toAsCollect_4(
        _plusSign_2(1n, _n),
        _plusSign_2(_size_1(_self), _n),
        _self,
        function (_index) {
          return _atWrap_2(_self, _index);
        },
      );
    });
  },
], [
  ["rotateLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3RhdGVMZWZ0KDEpCgl9",
  function (_self) {
    return _rotateLeft_2(_self, 1n);
  },
], [
  ["rotateLeftInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGxlZnQgPSBzZWxmLmZpcnN0OwoJCTEudG9EbyhuIC0gMSkgeyA6aSB8CgkJCXNlbGZbaV0gOj0gc2VsZltpICsgMV0KCQl9OwoJCXNlbGZbbl0gOj0gbGVmdDsKCQlzZWxmCgl9",
  function (_self) {
    let _n = _size_1(_self);
    let _left = _first_1(_self);
    _toDo_3(1n, _hyphenMinus_2(_n, 1n), function (_i) {
      return _putInPlace_3(_self, _i, _at_2(_self, _plusSign_2(_i, 1n)));
    });
    _putInPlace_3(_self, _n, _left);
    return _self;
  },
], [
  ["rotateRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3RhdGVSaWdodCgxKQoJfQ==",
  function (_self) {
    return _rotateRight_2(_self, 1n);
  },
], [
  ["rotateRight"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoMSAtIGFuSW50ZWdlcikudG9Bc0NvbGxlY3Qoc2VsZi5zaXplIC0gYW5JbnRlZ2VyLCBzZWxmKSB7IDppbmRleCB8CgkJCXNlbGYuYXRXcmFwKGluZGV4KQoJCX0KCX0=",
  function (_self, _anInteger) {
    return _toAsCollect_4(
      _hyphenMinus_2(1n, _anInteger),
      _hyphenMinus_2(_size_1(_self), _anInteger),
      _self,
      function (_index) {
        return _atWrap_2(_self, _index);
      },
    );
  },
], [
  ["runningMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSAtSW5maW5pdHk7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA+IHgpLmlmVHJ1ZSB7CgkJCQl4IDo9IGVhY2gKCQkJfTsKCQkJeAoJCX0KCX0=",
  function (_self) {
    let _x = -Infinity;
    return _collect_2(_self, function (_each) {
      _ifTrue_2(_greaterThanSign_2(_each, _x), function () {
        return _x = _each;
      });
      return _x;
    });
  },
], [
  ["runningMin"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBJbmZpbml0eTsKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCShlYWNoIDwgeCkuaWZUcnVlIHsKCQkJCXggOj0gZWFjaAoJCQl9OwoJCQl4CgkJfQoJfQ==",
  function (_self) {
    let _x = Infinity;
    return _collect_2(_self, function (_each) {
      _ifTrue_2(_lessThanSign_2(_each, _x), function () {
        return _x = _each;
      });
      return _x;
    });
  },
], [
  ["scanLeft"],
  ["self", "aFunction/2", "x0", "i0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOngwIDppMCB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJc2VsZi5jb3B5CgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldyhzZWxmLnNpemUpOwoJCQlsZXQgbmV4dEl0ZW0gPSB4MDsKCQkJYW5zd2VyWzFdIDo9IG5leHRJdGVtOwoJCQkxTC50b0RvKHNlbGYuc2l6ZSAtIDFMKSB7IDppbmRleCB8CgkJCQluZXh0SXRlbSA6PSBhRnVuY3Rpb24obmV4dEl0ZW0sIHNlbGZbaW5kZXggKyBpMF0pOwoJCQkJYW5zd2VyW2luZGV4ICsgMUxdIDo9IG5leHRJdGVtCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _aFunction_2, _x0, _i0) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _x0, _i0",
    );

    return _ifEmpty_3(_self, function () {
      return _copy_1(_self);
    }, function () {
      let _answer = _new_2(_self, _size_1(_self));
      let _nextItem = _x0;
      _putInPlace_3(_answer, 1n, _nextItem);
      _toDo_3(1n, _hyphenMinus_2(_size_1(_self), 1n), function (_index) {
        _nextItem = _aFunction_2(
          _nextItem,
          _at_2(_self, _plusSign_2(_index, _i0)),
        );
        return _putInPlace_3(_answer, _plusSign_2(_index, 1n), _nextItem);
      });
      return _answer;
    });
  },
], [
  ["scanLeft", "scan"],
  ["self", "aFunction/2", "x0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOngwIHwKCQlzZWxmLnNjYW5MZWZ0KGFGdW5jdGlvbi8yLCB4MCwgMEwpCgl9",
  function (_self, _aFunction_2, _x0) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _x0",
    );

    return _scanLeft_4(_self, _aFunction_2, _x0, 0n);
  },
], [
  ["scanLeft", "scan"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCXNlbGYuY29weQoJCX0gewoJCQlzZWxmLnNjYW5MZWZ0KGFGdW5jdGlvbi8yLCBzZWxmWzFMXSwgMUwpCgkJfQoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _ifEmpty_3(_self, function () {
      return _copy_1(_self);
    }, function () {
      return _scanLeft_4(_self, _aFunction_2, _at_2(_self, 1n), 1n);
    });
  },
], [
  ["scanLeftAssociatingRight"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCXNlbGYuY29weQoJCX0gewoJCQkxTC50byhzZWxmLnNpemUpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlzZWxmLmZvbGRSaWdodFByZWZpeChlYWNoLCBhRnVuY3Rpb24vMikKCQkJfQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _ifEmpty_3(_self, function () {
      return _copy_1(_self);
    }, function () {
      return _collect_2(_to_2(1n, _size_1(_self)), function (_each) {
        return _foldRightPrefix_3(_self, _each, _aFunction_2);
      });
    });
  },
], [
  ["scanRight"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCXNlbGYuY29weQoJCX0gewoJCQlsZXQgYW5zd2VyID0gc2VsZi5uZXcoc2VsZi5zaXplKTsKCQkJbGV0IG5leHRJdGVtID0gc2VsZltzZWxmLnNpemVdOwoJCQlhbnN3ZXJbc2VsZi5zaXplXSA6PSBuZXh0SXRlbTsKCQkJKHNlbGYuc2l6ZSAtIDEpLnRvQnlEbygxLCAtMSkgeyA6aW5kZXggfAoJCQkJbmV4dEl0ZW0gOj0gYUZ1bmN0aW9uKHNlbGZbaW5kZXhdLCBuZXh0SXRlbSk7CgkJCQlhbnN3ZXJbaW5kZXhdIDo9IG5leHRJdGVtCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _ifEmpty_3(_self, function () {
      return _copy_1(_self);
    }, function () {
      let _answer = _new_2(_self, _size_1(_self));
      let _nextItem = _at_2(_self, _size_1(_self));
      _putInPlace_3(_answer, _size_1(_self), _nextItem);
      _toByDo_4(_hyphenMinus_2(_size_1(_self), 1n), 1n, -1n, function (_index) {
        _nextItem = _aFunction_2(_at_2(_self, _index), _nextItem);
        return _putInPlace_3(_answer, _index, _nextItem);
      });
      return _answer;
    });
  },
], [
  ["second"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZlsxICsgMV0KCX0=",
  function (_self) {
    return _at_2(_self, _plusSign_2(1n, 1n));
  },
], [
  ["second"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3B5RnJvbVRvKG4gKyAxLCBuICogMikKCX0=",
  function (_self, _n) {
    return _copyFromTo_3(_self, _plusSign_2(_n, 1n), _asterisk_2(_n, 2n));
  },
], [
  ["secondLast"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZltzZWxmLnNpemUgLSAxXQoJfQ==",
  function (_self) {
    return _at_2(_self, _hyphenMinus_2(_size_1(_self), 1n));
  },
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmluZGljZXNEbyB7IDppbmRleCB8CgkJCWFGdW5jdGlvbihzZWxmW2luZGV4XSkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKHNlbGZbaW5kZXhdKQoJCQl9CgkJfTsKCQlzZWxmLm5ld0Zyb20oYW5zd2VyKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = [];
    _indicesDo_2(_self, function (_index) {
      return _ifTrue_2(_aFunction_1(_at_2(_self, _index)), function () {
        return _addInPlace_2(_answer, _at_2(_self, _index));
      });
    });
    return _newFrom_2(_self, _answer);
  },
], [
  ["selfClassify"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udWIuY29sbGVjdCB7IDphIHwKCQkJc2VsZi5jb2xsZWN0IHsgOmIgfAoJCQkJYSA9IGIKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _collect_2(_nub_1(_self), function (_a) {
      return _collect_2(_self, function (_b) {
        return _equalsSign_2(_a, _b);
      });
    });
  },
], [
  ["semiconvergents"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBmaW5hbCA9IHNlbGYuZnJvbUNvbnRpbnVlZEZyYWN0aW9uOwoJCWZpbmFsLmlzWmVyby5pZiB7CgkJCVswLzFdCgkJfSB7CgkJCWxldCBsYXN0RXJyb3IgPSBmaW5hbDsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQlzZWxmLnByZWZpeGVzRG8geyA6ZWFjaCB8CgkJCQkJbGV0IHogPSBlYWNoLmxhc3Q7CgkJCQkJbGV0IGggPSAoeiAvIDIpLnJvdW5kVXA7CgkJCQkJbGV0IHAgPSBlYWNoLmFsbEJ1dExhc3Q7CgkJCQkJaC50b0RvKHopIHsgOmsgfAoJCQkJCQlsZXQgYyA9IHAgKysgW2tdOwoJCQkJCQlsZXQgciA9IGMuZnJvbUNvbnRpbnVlZEZyYWN0aW9uOwoJCQkJCQlsZXQgbmV4dEVycm9yID0gKGZpbmFsIC0gcikuYWJzOwoJCQkJCQkobmV4dEVycm9yIDwgbGFzdEVycm9yKS5pZlRydWUgewoJCQkJCQkJYW5zd2VyLmFkZCEocik7CgkJCQkJCQlsYXN0RXJyb3IgOj0gbmV4dEVycm9yCgkJCQkJCX07CgkJCQkJCSgoZmluYWwgLSByKS5hYnMgPCBlcHNpbG9uKS5pZlRydWUgewoJCQkJCQkJYW5zd2VyLnJldHVybgoJCQkJCQl9CgkJCQkJfQoJCQkJfTsKCQkJCWFuc3dlcgoJCQl9CgkJfQoJfQ==",
  function (_self, _epsilon) {
    let _answer = [];
    let _final = _fromContinuedFraction_1(_self);
    return _if_3(_isZero_1(_final), function () {
      return [_Fraction_2(0n, 1n)];
    }, function () {
      let _lastError = _final;
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _prefixesDo_2(_self, function (_each) {
          let _z = _last_1(_each);
          let _h = _roundUp_1(_solidus_2(_z, 2n));
          let _p = _allButLast_1(_each);
          return _toDo_3(_h, _z, function (_k) {
            let _c = _plusSignPlusSign_2(_p, [_k]);
            let _r = _fromContinuedFraction_1(_c);
            let _nextError = _abs_1(_hyphenMinus_2(_final, _r));
            _ifTrue_2(_lessThanSign_2(_nextError, _lastError), function () {
              _addInPlace_2(_answer, _r);
              return _lastError = _nextError;
            });
            return _ifTrue_2(
              _lessThanSign_2(_abs_1(_hyphenMinus_2(_final, _r)), _epsilon),
              function () {
                return _return_1(_answer);
              },
            );
          });
        });
        return _answer;
      });
    });
  },
], [
  ["sequenceReplace"],
  ["list", "rules", "n"],
  "eyA6bGlzdCA6cnVsZXMgOm4gfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgaSA9IDE7CgkJbGV0IGogPSAwOwoJCWxldCBrID0gbGlzdC5zaXplOwoJCXJ1bGVzIDo9IHJ1bGVzLm5lc3Q7CgkJeyBpIDw9IGsgJiB7IGogPCBuIH0gfS53aGlsZVRydWUgewoJCQlsZXQgciA9IDE7CgkJCWxldCBtID0gZmFsc2U7CgkJCXsgciA8PSBydWxlcy5zaXplICYgeyBtLm5vdCB9IH0ud2hpbGVUcnVlIHsKCQkJCWxldCB1ID0gcnVsZXNbcl0ua2V5Lm5lc3Q7CgkJCQlsZXQgZSA9IGkgKyB1LnNpemUgLSAxOwoJCQkJKGUgPiBrKS5pZiB7CgkJCQkJciA6PSByICsgMQoJCQkJfSB7CgkJCQkJbGV0IHYgPSBMaXN0VmlldyhsaXN0LCBpLCBlLCAxKTsKCQkJCQl1Lmhhc0VxdWFsRWxlbWVudHModikuaWYgewoJCQkJCQlsZXQgdyA9IHJ1bGVzW3JdLnZhbHVlLm5lc3Q7CgkJCQkJCWFuc3dlci5hZGRBbGwhKHcpOwoJCQkJCQltIDo9IHRydWU7CgkJCQkJCWkgOj0gaSArIHUuc2l6ZTsKCQkJCQkJaiA6PSBqICsgMQoJCQkJCX0gewoJCQkJCQlyIDo9IHIgKyAxCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQltLmlmRmFsc2UgewoJCQkJYW5zd2VyLmFkZCEobGlzdFtpXSk7CgkJCQlpIDo9IGkgKyAxCgkJCX0KCQl9OwoJCShpIDwgaykuaWZUcnVlIHsKCQkJYW5zd2VyLmFkZEFsbCEoTGlzdFZpZXcobGlzdCwgaSwgaywgMSkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_list, _rules, _n) {
    let _answer = [];
    let _i = 1n;
    let _j = 0n;
    let _k = _size_1(_list);
    _rules = _nest_1(_rules);
    _whileTrue_2(function () {
      return _ampersand_2(_lessThanSignEqualsSign_2(_i, _k), function () {
        return _lessThanSign_2(_j, _n);
      });
    }, function () {
      let _r = 1n;
      let _m = false;
      _whileTrue_2(function () {
        return _ampersand_2(
          _lessThanSignEqualsSign_2(_r, _size_1(_rules)),
          function () {
            return _not_1(_m);
          },
        );
      }, function () {
        let _u = _nest_1(_key_1(_at_2(_rules, _r)));
        let _e = _hyphenMinus_2(_plusSign_2(_i, _size_1(_u)), 1n);
        return _if_3(_greaterThanSign_2(_e, _k), function () {
          return _r = _plusSign_2(_r, 1n);
        }, function () {
          let _v = _ListView_4(_list, _i, _e, 1n);
          return _if_3(_hasEqualElements_2(_u, _v), function () {
            let _w = _nest_1(_value_1(_at_2(_rules, _r)));
            _addAllInPlace_2(_answer, _w);
            _m = true;
            _i = _plusSign_2(_i, _size_1(_u));
            return _j = _plusSign_2(_j, 1n);
          }, function () {
            return _r = _plusSign_2(_r, 1n);
          });
        });
      });
      return _ifFalse_2(_m, function () {
        _addInPlace_2(_answer, _at_2(_list, _i));
        return _i = _plusSign_2(_i, 1n);
      });
    });
    _ifTrue_2(_lessThanSign_2(_i, _k), function () {
      return _addAllInPlace_2(_answer, _ListView_4(_list, _i, _k, 1n));
    });
    return _answer;
  },
], [
  ["sequenceReplace"],
  ["list", "rules"],
  "eyA6bGlzdCA6cnVsZXMgfAoJCXNlcXVlbmNlUmVwbGFjZShsaXN0LCBydWxlcywgSW5maW5pdHkpCgl9",
  function (_list, _rules) {
    return _sequenceReplace_3(_list, _rules, Infinity);
  },
], [
  ["shiftRegisterSequence"],
  ["initialState", "taps", "count"],
  "eyA6aW5pdGlhbFN0YXRlIDp0YXBzIDpjb3VudCB8CgkJbGV0IHJlZ2lzdGVyID0gaW5pdGlhbFN0YXRlLmNvcHk7CgkJbGV0IGsgPSByZWdpc3Rlci5zaXplOwoJCWxldCBzdGVwID0gewoJCQlsZXQgYml0ID0gdGFwcy5jb2xsZWN0IHsgOmkgfAoJCQkJcmVnaXN0ZXJbayArIDEgLSBpXQoJCQl9LnJlZHVjZShwbHVzLzIpICUgMjsKCQkJcmVnaXN0ZXIucmVtb3ZlTGFzdCE7CgkJCXJlZ2lzdGVyLmFkZEZpcnN0IShiaXQpOwoJCQliaXQKCQl9OwoJCWxldCBhbnN3ZXIgPSBbcmVnaXN0ZXIuZmlyc3RdOwoJCShjb3VudCAtIDEpLnRpbWVzUmVwZWF0IHsKCQkJYW5zd2VyLmFkZCEoc3RlcCgpKQoJCX07CgkJYW5zd2VyCgl9",
  function (_initialState, _taps, _count) {
    let _register = _copy_1(_initialState);
    let _k = _size_1(_register);
    let _step_0 = function () {
      let _bit = _percentSign_2(
        _reduce_2(
          _collect_2(_taps, function (_i) {
            return _at_2(_register, _hyphenMinus_2(_plusSign_2(_k, 1n), _i));
          }),
          _plus_2,
        ),
        2n,
      );
      _removeLastInPlace_1(_register);
      _addFirstInPlace_2(_register, _bit);
      return _bit;
    };
    sl.splArityCheck(
      _step_0,
      0,
      "Initializer: _step_0",
    );
    let _answer = [_first_1(_register)];
    _timesRepeat_2(_hyphenMinus_2(_count, 1n), function () {
      return _addInPlace_2(_answer, _step_0());
    });
    return _answer;
  },
], [
  ["softMax"],
  ["z", "beta"],
  "eyA6eiA6YmV0YSB8CgkJei5pc1ZlY3Rvci5pZiB7CgkJCWxldCBhID0gKGJldGEgKiB6KS5leHA7CgkJCWEgLyBhLnN1bQoJCX0gewoJCQl6LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLnNvZnRNYXgoYmV0YSkKCQkJfQoJCX0KCX0=",
  function (_z, _beta) {
    return _if_3(_isVector_1(_z), function () {
      let _a = _exp_1(_asterisk_2(_beta, _z));
      return _solidus_2(_a, _sum_1(_a));
    }, function () {
      return _collect_2(_z, function (_each) {
        return _softMax_2(_each, _beta);
      });
    });
  },
], [["softMax"], ["z"], "eyA6eiB8CgkJei5zb2Z0TWF4KDEpCgl9", function (_z) {
  return _softMax_2(_z, 1n);
}], [
  ["split"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCVtdCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJbGV0IHN0YXJ0SW5kZXggPSAxOwoJCQlsZXQgcHJldmlvdXMgPSBzZWxmLmZpcnN0OwoJCQkyLnRvRG8oc2VsZi5zaXplKSB7IDppbmRleCB8CgkJCQlsZXQgbmV4dEl0ZW0gPSBzZWxmW2luZGV4XTsKCQkJCWFGdW5jdGlvbihwcmV2aW91cywgbmV4dEl0ZW0pLmlmRmFsc2UgewoJCQkJCWFuc3dlci5hZGQhKHNlbGYuY29weUZyb21UbyhzdGFydEluZGV4LCBpbmRleCAtIDEpKTsKCQkJCQlzdGFydEluZGV4IDo9IGluZGV4CgkJCQl9OwoJCQkJcHJldmlvdXMgOj0gbmV4dEl0ZW0KCQkJfTsKCQkJYW5zd2VyLmFkZCEoc2VsZi5jb3B5RnJvbVRvKHN0YXJ0SW5kZXgsIHNlbGYuc2l6ZSkpOwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _ifEmpty_3(_self, function () {
      return [];
    }, function () {
      let _answer = [];
      let _startIndex = 1n;
      let _previous = _first_1(_self);
      _toDo_3(2n, _size_1(_self), function (_index) {
        let _nextItem = _at_2(_self, _index);
        _ifFalse_2(_aFunction_2(_previous, _nextItem), function () {
          _addInPlace_2(
            _answer,
            _copyFromTo_3(_self, _startIndex, _hyphenMinus_2(_index, 1n)),
          );
          return _startIndex = _index;
        });
        return _previous = _nextItem;
      });
      _addInPlace_2(_answer, _copyFromTo_3(_self, _startIndex, _size_1(_self)));
      return _answer;
    });
  },
], [
  ["splitBy"],
  ["self", "f/1"],
  "eyA6c2VsZiA6Zi8xIHwKCQlzZWxmLnNwbGl0IHsgOnggOnkgfAoJCQlmKHgpID0gZih5KQoJCX0KCX0=",
  function (_self, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _f_1",
    );

    return _split_2(_self, function (_x, _y) {
      return _equalsSign_2(_f_1(_x), _f_1(_y));
    });
  },
], [
  ["splitOn", "sequenceSplit"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLnNwbGl0T25EbyhhQ29sbGVjdGlvbikgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aCollection) {
    let _answer = [];
    _splitOnDo_3(_self, _aCollection, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["splitOnDo"],
  ["self", "aCollection", "aFunction/1"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8xIHwKCQlsZXQgbGFzdEluZGV4ID0gMTsKCQlsZXQgbmV4dEluZGV4ID0gbmlsOwoJCXsKCQkJbmV4dEluZGV4IDo9IHNlbGYuaW5kZXhPZlN1YnN0cmluZ1N0YXJ0aW5nQXQoYUNvbGxlY3Rpb24sIGxhc3RJbmRleCk7CgkJCW5leHRJbmRleCA9IDAKCQl9LndoaWxlRmFsc2UgewoJCQlhRnVuY3Rpb24oc2VsZi5jb3B5RnJvbVRvKGxhc3RJbmRleCwgbmV4dEluZGV4IC0gMSkpOwoJCQlsYXN0SW5kZXggOj0gbmV4dEluZGV4ICsgYUNvbGxlY3Rpb24uc2l6ZQoJCX07CgkJYUZ1bmN0aW9uKHNlbGYuY29weUZyb21UbyhsYXN0SW5kZXgsIHNlbGYuc2l6ZSkpCgl9",
  function (_self, _aCollection, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aCollection, _aFunction_1",
    );

    let _lastIndex = 1n;
    let _nextIndex = null;
    _whileFalse_2(function () {
      _nextIndex = _indexOfSubstringStartingAt_3(
        _self,
        _aCollection,
        _lastIndex,
      );
      return _equalsSign_2(_nextIndex, 0n);
    }, function () {
      _aFunction_1(
        _copyFromTo_3(_self, _lastIndex, _hyphenMinus_2(_nextIndex, 1n)),
      );
      return _lastIndex = _plusSign_2(_nextIndex, _size_1(_aCollection));
    });
    return _aFunction_1(_copyFromTo_3(_self, _lastIndex, _size_1(_self)));
  },
], [
  ["splitPlaces"],
  ["self", "counts"],
  "eyA6c2VsZiA6Y291bnRzIHwKCQlsZXQgayA9IGNvdW50cy5zaXplOwoJCWxldCBzdGFydEluZGljZXMgPSAoWzFdICsrIGNvdW50cykucHJlZml4U3VtOwoJCTEudG9Db2xsZWN0KGspIHsgOmkgfAoJCQlsZXQgaiA9IHN0YXJ0SW5kaWNlc1tpXTsKCQkJbGV0IGsgPSBjb3VudHNbaV07CgkJCXNlbGYuY29weUZyb21UbyhqLCBqICsgayAtIDEpCgkJfQoJfQ==",
  function (_self, _counts) {
    let _k = _size_1(_counts);
    let _startIndices = _prefixSum_1(_plusSignPlusSign_2([1n], _counts));
    return _toCollect_3(1n, _k, function (_i) {
      let _j = _at_2(_startIndices, _i);
      let _k = _at_2(_counts, _i);
      return _copyFromTo_3(_self, _j, _hyphenMinus_2(_plusSign_2(_j, _k), 1n));
    });
  },
], [
  ["subsetPosition"],
  ["self", "sublist"],
  "eyA6c2VsZiA6c3VibGlzdCB8CgkJbGV0IGkgPSBzdWJsaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuaW5kaWNlc09mKGVhY2gpCgkJfTsKCQlsZXQgYiA9IGkuY29sbGVjdChzaXplLzEpOwoJCWxldCBrID0gWzAgLi4gYi5wcm9kdWN0IC0gMV07CgkJay5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgaiA9IGVhY2gubWl4ZWRSYWRpeEVuY29kZShiKSArIDE7CgkJCWkud2l0aENvbGxlY3QoaiwgYXQvMikKCQl9Cgl9",
  function (_self, _sublist) {
    let _i = _collect_2(_sublist, function (_each) {
      return _indicesOf_2(_self, _each);
    });
    let _b = _collect_2(_i, _size_1);
    let _k = _listRange_2(0n, _hyphenMinus_2(_product_1(_b), 1n));
    return _collect_2(_k, function (_each) {
      let _j = _plusSign_2(_mixedRadixEncode_2(_each, _b), 1n);
      return _withCollect_3(_i, _j, _at_2);
    });
  },
], [
  ["suffixProduct"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuUmlnaHQoKikKCX0=",
  function (_self) {
    return _scanRight_2(_self, _asterisk_2);
  },
], [
  ["suffixSum", "reverseAccumulate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuUmlnaHQoKykKCX0=",
  function (_self) {
    return _scanRight_2(_self, _plusSign_2);
  },
], [
  ["suffixes"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuc3VmZml4ZXNEbyB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = [];
    _suffixesDo_2(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["suffixesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBzaXplID0gc2VsZi5zaXplOwoJCTEudG9EbyhzaXplKSB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKHNlbGYuY29weUZyb21UbyhlYWNoLCBzaXplKSkKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _size = _size_1(_self);
    return _toDo_3(1n, _size, function (_each) {
      return _aFunction_1(_copyFromTo_3(_self, _each, _size));
    });
  },
], [
  ["suffixesStream"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGkgPSAwOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJaSA6PSBpICsgMTsKCQkJKGkgPD0gbikuaWYgewoJCQkJc2VsZi5jb3B5RnJvbVRvKGksIG4pCgkJCX0gewoJCQkJbmlsCgkJCX0KCQl9IHsKCQkJaSA6PSAwCgkJfQoJfQ==",
  function (_self) {
    let _n = _size_1(_self);
    let _i = 0n;
    return _FunctionStream_2(function () {
      _i = _plusSign_2(_i, 1n);
      return _if_3(_lessThanSignEqualsSign_2(_i, _n), function () {
        return _copyFromTo_3(_self, _i, _n);
      }, function () {
        return null;
      });
    }, function () {
      return _i = 0n;
    });
  },
], [
  ["swapAllWithInPlace"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJaW5kaWNlcy5yYW5rLmNhc2VPZigKCQkJWwoJCQkJMiAtPiB7CgkJCQkJaW5kaWNlcy5kbyB7IDplYWNoIHwKCQkJCQkJbGV0IFtpLCBqXSA9IGVhY2g7CgkJCQkJCWxldCB4ID0gc2VsZltpXTsKCQkJCQkJc2VsZltpXSA6PSBzZWxmW2pdOwoJCQkJCQlzZWxmW2pdIDo9IHgKCQkJCQl9CgkJCQl9LAoJCQkJMyAtPiB7CgkJCQkJaW5kaWNlcy5kbyB7IDplYWNoIHwKCQkJCQkJbGV0IFtpLCBqXSA9IGVhY2g7CgkJCQkJCWxldCB4ID0gc2VsZi5hdFBhdGgoaSk7CgkJCQkJCXNlbGYuYXRQYXRoUHV0IShpLCBzZWxmLmF0UGF0aChqKSk7CgkJCQkJCXNlbGYuYXRQYXRoUHV0IShqLCB4KQoJCQkJCX0KCQkJCX0KCQkJXQoJCSkKCX0=",
  function (_self, _indices) {
    return _caseOf_2(_rank_1(_indices), [
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _do_2(_indices, function (_each) {
          let __SplVar5 = _assertIsOfSize_2(_each, 2n);
          let _i = _at_2(__SplVar5, 1n);
          let _j = _at_2(__SplVar5, 2n);
          let _x = _at_2(_self, _i);
          _putInPlace_3(_self, _i, _at_2(_self, _j));
          return _putInPlace_3(_self, _j, _x);
        });
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return _do_2(_indices, function (_each) {
          let __SplVar6 = _assertIsOfSize_2(_each, 2n);
          let _i = _at_2(__SplVar6, 1n);
          let _j = _at_2(__SplVar6, 2n);
          let _x = _atPath_2(_self, _i);
          _atPathPutInPlace_3(_self, _i, _atPath_2(_self, _j));
          return _atPathPutInPlace_3(_self, _j, _x);
        });
      }),
    ]);
  },
], [
  ["swapPathWithInPlace"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJbGV0IHggPSBzZWxmLmF0UGF0aChpKTsKCQlzZWxmLmF0UGF0aFB1dCEoaSwgc2VsZi5hdFBhdGgoaikpOwoJCXNlbGYuYXRQYXRoUHV0IShqLCB4KQoJfQ==",
  function (_self, _i, _j) {
    let _x = _atPath_2(_self, _i);
    _atPathPutInPlace_3(_self, _i, _atPath_2(_self, _j));
    return _atPathPutInPlace_3(_self, _j, _x);
  },
], [
  ["swapWithInPlace"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJbGV0IHggPSBzZWxmW2ldOwoJCXNlbGZbaV0gOj0gc2VsZltqXTsKCQlzZWxmW2pdIDo9IHgKCX0=",
  function (_self, _i, _j) {
    let _x = _at_2(_self, _i);
    _putInPlace_3(_self, _i, _at_2(_self, _j));
    return _putInPlace_3(_self, _j, _x);
  },
], [
  ["symmetricInterleave"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgayA9IHNlbGYuc2l6ZS5tYXgoYUxpc3Quc2l6ZSk7CgkJMS50b0RvKGspIHsgOmkgfAoJCQlhbnN3ZXIuYWRkIShzZWxmLmF0V3JhcChpKSk7CgkJCWFuc3dlci5hZGQhKGFMaXN0LmF0V3JhcChpKSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _aList) {
    let _answer = [];
    let _k = _max_2(_size_1(_self), _size_1(_aList));
    _toDo_3(1n, _k, function (_i) {
      _addInPlace_2(_answer, _atWrap_2(_self, _i));
      return _addInPlace_2(_answer, _atWrap_2(_aList, _i));
    });
    return _answer;
  },
], [
  ["take"],
  ["self", "count", "fill"],
  "eyA6c2VsZiA6Y291bnQgOmZpbGwgfAoJCShjb3VudCA8IDBMKS5pZiB7CgkJCXNlbGYudGFrZUxhc3QoY291bnQubmVnYXRlLCBmaWxsKQoJCX0gewoJCQlzZWxmLnRha2VGaXJzdChjb3VudCwgZmlsbCkKCQl9Cgl9",
  function (_self, _count, _fill) {
    return _if_3(_lessThanSign_2(_count, 0n), function () {
      return _takeLast_3(_self, _negate_1(_count), _fill);
    }, function () {
      return _takeFirst_3(_self, _count, _fill);
    });
  },
], [
  ["take"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCWxldCBuID0gY291bnQubWluKHNlbGYuc2l6ZSk7CgkJc2VsZi5jb3B5RnJvbVRvKDEsIG4pCgl9",
  function (_self, _count) {
    let _n = _min_2(_count, _size_1(_self));
    return _copyFromTo_3(_self, 1n, _n);
  },
], [
  ["takeDrop"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCVsKCQkJc2VsZi50YWtlKGNvdW50KSwKCQkJc2VsZi5kcm9wKGNvdW50KQoJCV0KCX0=",
  function (_self, _count) {
    return [_take_2(_self, _count), _drop_2(_self, _count)];
  },
], [
  ["takeFirst"],
  ["self", "count", "fill"],
  "eyA6c2VsZiA6Y291bnQgOmZpbGwgfAoJCShjb3VudCA+IHNlbGYuc2l6ZSkuaWYgewoJCQlzZWxmICsrIExpc3QoY291bnQgLSBzZWxmLnNpemUsIGZpbGwpCgkJfSB7CgkJCXNlbGYuY29weUZyb21UbygxLCBjb3VudCkKCQl9Cgl9",
  function (_self, _count, _fill) {
    return _if_3(_greaterThanSign_2(_count, _size_1(_self)), function () {
      return _plusSignPlusSign_2(
        _self,
        _List_2(_hyphenMinus_2(_count, _size_1(_self)), _fill),
      );
    }, function () {
      return _copyFromTo_3(_self, 1n, _count);
    });
  },
], [
  ["takeLast"],
  ["self", "count", "fill"],
  "eyA6c2VsZiA6Y291bnQgOmZpbGwgfAoJCShjb3VudCA+IHNlbGYuc2l6ZSkuaWYgewoJCQlMaXN0KGNvdW50IC0gc2VsZi5zaXplLCBmaWxsKSArKyBzZWxmCgkJfSB7CgkJCXNlbGYuY29weUZyb21UbyhzZWxmLnNpemUgLSBjb3VudCArIDEsIHNlbGYuc2l6ZSkKCQl9Cgl9",
  function (_self, _count, _fill) {
    return _if_3(_greaterThanSign_2(_count, _size_1(_self)), function () {
      return _plusSignPlusSign_2(
        _List_2(_hyphenMinus_2(_count, _size_1(_self)), _fill),
        _self,
      );
    }, function () {
      return _copyFromTo_3(
        _self,
        _plusSign_2(_hyphenMinus_2(_size_1(_self), _count), 1n),
        _size_1(_self),
      );
    });
  },
], [
  ["takeList"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgc3RhcnRJbmRleCA9IDE7CgkJYUxpc3QuZG8geyA6ZWFjaCB8CgkJCWxldCBlbmRJbmRleCA9IHN0YXJ0SW5kZXggKyBlYWNoIC0gMTsKCQkJYW5zd2VyLmFkZCEoc2VsZi5jb3B5RnJvbVRvKHN0YXJ0SW5kZXgsIGVuZEluZGV4KSk7CgkJCXN0YXJ0SW5kZXggOj0gZW5kSW5kZXggKyAxCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aList) {
    let _answer = [];
    let _startIndex = 1n;
    _do_2(_aList, function (_each) {
      let _endIndex = _hyphenMinus_2(_plusSign_2(_startIndex, _each), 1n);
      _addInPlace_2(_answer, _copyFromTo_3(_self, _startIndex, _endIndex));
      return _startIndex = _plusSign_2(_endIndex, 1n);
    });
    return _answer;
  },
], [
  ["takeWhile"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGV0ZWN0SW5kZXhJZkZvdW5kSWZOb25lIHsgOmVhY2ggfAoJCQllYWNoLmFGdW5jdGlvbi5ub3QKCQl9IHsgOmkgfAoJCQlzZWxmLmNvcHlGcm9tVG8oMSwgaSAtIDEpCgkJfSB7CgkJCXNlbGYKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _detectIndexIfFoundIfNone_4(_self, function (_each) {
      return _not_1(_aFunction_1(_each));
    }, function (_i) {
      return _copyFromTo_3(_self, 1n, _hyphenMinus_2(_i, 1n));
    }, function () {
      return _self;
    });
  },
], [["third"], ["self"], "eyA6c2VsZiB8CgkJc2VsZlszXQoJfQ==", function (_self) {
  return _at_2(_self, 3n);
}], [
  ["third"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3B5RnJvbVRvKG4gKiAyICsgMSwgbiAqIDMpCgl9",
  function (_self, _n) {
    return _copyFromTo_3(
      _self,
      _plusSign_2(_asterisk_2(_n, 2n), 1n),
      _asterisk_2(_n, 3n),
    );
  },
], [
  ["thirdLast"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZltzZWxmLnNpemUgLSAyXQoJfQ==",
  function (_self) {
    return _at_2(_self, _hyphenMinus_2(_size_1(_self), 2n));
  },
], [
  ["transpose"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuZGltZW5zaW9ucygyKTsKCQkxLnRvQXNDb2xsZWN0KG4sIHNlbGZbMV0pIHsgOmluZGV4IHwKCQkJc2VsZi5jb2xsZWN0IHsgOnJvdyB8CgkJCQlyb3dbaW5kZXhdCgkJCX0KCQl9Cgl9",
  function (_self) {
    let __SplVar7 = _assertIsOfSize_2(_dimensions_2(_self, 2n), 2n);
    let _m = _at_2(__SplVar7, 1n);
    let _n = _at_2(__SplVar7, 2n);
    return _toAsCollect_4(1n, _n, _at_2(_self, 1n), function (_index) {
      return _collect_2(_self, function (_row) {
        return _at_2(_row, _index);
      });
    });
  },
], [
  ["transposeBy", "transpose"],
  ["self", "permutation"],
  "eyA6c2VsZiA6cGVybXV0YXRpb24gfAoJCXBlcm11dGF0aW9uLmlzUGVybXV0YXRpb25MaXN0LmlmIHsKCQkJbGV0IGZyb21TaGFwZSA9IHNlbGYuc2hhcGU7CgkJCWxldCB0b1NoYXBlID0gZnJvbVNoYXBlLmF0QWxsKHBlcm11dGF0aW9uKTsKCQkJbGV0IGludmVyc2UgPSBwZXJtdXRhdGlvbi5pbnZlcnNlUGVybXV0YXRpb24ubGlzdChwZXJtdXRhdGlvbi5zaXplKTsKCQkJeyA6dG9JbmRleCB8CgkJCQlsZXQgZnJvbUluZGV4ID0gdG9JbmRleC5hdEFsbChpbnZlcnNlKTsKCQkJCXNlbGYuYXRQYXRoKGZyb21JbmRleCkKCQkJfS5maWxsKHRvU2hhcGUpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BTZXF1ZW5jZT4+dHJhbnNwb3NlQnk6IG5vdCBwZXJtdXRhdGlvbicpCgkJfQoJfQ==",
  function (_self, _permutation) {
    return _if_3(_isPermutationList_1(_permutation), function () {
      let _fromShape = _shape_1(_self);
      let _toShape = _atAll_2(_fromShape, _permutation);
      let _inverse = _list_2(
        _inversePermutation_1(_permutation),
        _size_1(_permutation),
      );
      return _fill_2(function (_toIndex) {
        let _fromIndex = _atAll_2(_toIndex, _inverse);
        return _atPath_2(_self, _fromIndex);
      }, _toShape);
    }, function () {
      return _error_2(_self, "@Sequence>>transposeBy: not permutation");
    });
  },
], [
  ["transposeIrregular"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmNvbGxlY3Qoc2l6ZS8xKS5tYXg7CgkJMS50b0FzQ29sbGVjdChuLCBzZWxmLmZpcnN0KSB7IDppbmRleCB8CgkJCXNlbGYuY29sbGVjdCB7IDpyb3cgfAoJCQkJcm93LmF0V3JhcChpbmRleCkKCQkJfQoJCX0KCX0=",
  function (_self) {
    let _n = _max_1(_collect_2(_self, _size_1));
    return _toAsCollect_4(1n, _n, _first_1(_self), function (_index) {
      return _collect_2(_self, function (_row) {
        return _atWrap_2(_row, _index);
      });
    });
  },
], [
  ["triangularDifferenceTable"],
  ["a", "f/2"],
  "eyA6YSA6Zi8yIHwKCQlsZXQgayA9IGEuc2l6ZTsKCQkxLnRvQ29sbGVjdChrIC0gMSkgeyA6biB8CgkJCTEudG9Db2xsZWN0KGsgLSBuKSB7IDppIHwKCQkJCWYoYVtpICsgbl0sIGFbaV0pCgkJCX0KCQl9Cgl9",
  function (_a, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _a, _f_2",
    );

    let _k = _size_1(_a);
    return _toCollect_3(1n, _hyphenMinus_2(_k, 1n), function (_n) {
      return _toCollect_3(1n, _hyphenMinus_2(_k, _n), function (_i) {
        return _f_2(_at_2(_a, _plusSign_2(_i, _n)), _at_2(_a, _i));
      });
    });
  },
], [
  ["triangularDifferenceTable"],
  ["a"],
  "eyA6YSB8CgkJYS50cmlhbmd1bGFyRGlmZmVyZW5jZVRhYmxlKC0pCgl9",
  function (_a) {
    return _triangularDifferenceTable_2(_a, _hyphenMinus_2);
  },
], [
  ["tuples"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dXBsZXNDb2xsZWN0KGNvcHkvMSkKCX0=",
  function (_self) {
    return _tuplesCollect_2(_self, _copy_1);
  },
], [
  ["tuples"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgSW50ZWdlciB8CgkJTGlzdChjb3VudCwgc2VsZikudHVwbGVzCgl9",
  function (_self, _count) {
    _count = _Integer_1(_count);
    return _tuples_1(_List_2(_count, _self));
  },
], [
  ["tuplesArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoYXBlID0gc2VsZi5jb2xsZWN0KHNpemUvMSkgKysgW3NlbGYuc2l6ZV07CgkJc2VsZi50dXBsZXMucmVzaGFwZShzaGFwZSkKCX0=",
  function (_self) {
    let _shape = _plusSignPlusSign_2(_collect_2(_self, _size_1), [
      _size_1(_self),
    ]);
    return _reshape_2(_tuples_1(_self), _shape);
  },
], [
  ["tuplesCollect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLnR1cGxlc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoLmFGdW5jdGlvbikKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = [];
    _tuplesDo_2(_self, function (_each) {
      return _addInPlace_2(_answer, _aFunction_1(_each));
    });
    return _answer;
  },
], [
  ["tuplesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCB0dXBsZUNvdW50ID0gc2VsZi5jb2xsZWN0KHNpemUvMSkucHJvZHVjdDsKCQlsZXQgdHVwbGUgPSBzZWxmLm5ldyhzZWxmLnNpemUpOwoJCTEudG9Ebyh0dXBsZUNvdW50KSB7IDppIHwKCQkJbGV0IGsgPSBpIC0gMTsKCQkJc2VsZi5zaXplLnRvQnlEbygxLCAtMSkgeyA6aiB8CgkJCQlsZXQgZnJvbVNlcXVlbmNlID0gc2VsZltqXTsKCQkJCXR1cGxlW2pdIDo9IGZyb21TZXF1ZW5jZVtrICUgZnJvbVNlcXVlbmNlLnNpemUgKyAxXTsKCQkJCWsgOj0gayAvLyBmcm9tU2VxdWVuY2Uuc2l6ZQoJCQl9OwoJCQlhRnVuY3Rpb24odHVwbGUpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _tupleCount = _product_1(_collect_2(_self, _size_1));
    let _tuple = _new_2(_self, _size_1(_self));
    return _toDo_3(1n, _tupleCount, function (_i) {
      let _k = _hyphenMinus_2(_i, 1n);
      _toByDo_4(_size_1(_self), 1n, -1n, function (_j) {
        let _fromSequence = _at_2(_self, _j);
        _putInPlace_3(
          _tuple,
          _j,
          _at_2(
            _fromSequence,
            _plusSign_2(_percentSign_2(_k, _size_1(_fromSequence)), 1n),
          ),
        );
        return _k = _solidusSolidus_2(_k, _size_1(_fromSequence));
      });
      return _aFunction_1(_tuple);
    });
  },
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6aW5kZXggfAoJCQlzZWxmLmF0KGluZGV4KQoJCX0KCX0=",
  function (_self) {
    return function (_index) {
      return _at_2(_self, _index);
    };
  },
], [
  ["unique"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlzZWxmLm51Yihjb21wYXJhdG9yLzIpLnNvcnQhCgl9",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    return _sortInPlace_1(_nub_2(_self, _comparator_2));
  },
], [
  ["uniqueElements"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYud2l0aEluZGV4Q29sbGVjdCB7IDpwIDppIHwKCQkJbGV0IHNlZW4gPSBbXTsKCQkJc2VsZi53aXRoSW5kZXhEbyB7IDpxIDpqIHwKCQkJCShpICE9IGopLmlmVHJ1ZSB7CgkJCQkJcS5kbyB7IDplYWNoIHwKCQkJCQkJc2Vlbi5pbmNsdWRlc0J5KGVhY2gsIGFGdW5jdGlvbi8yKS5pZkZhbHNlIHsKCQkJCQkJCXNlZW4uYWRkIShlYWNoKQoJCQkJCQl9CgkJCQkJfQoJCQkJfQoJCQl9OwoJCQlwLmRpZmZlcmVuY2Uoc2VlbikubnViKGFGdW5jdGlvbi8yKQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _withIndexCollect_2(_self, function (_p, _i) {
      let _seen = [];
      _withIndexDo_2(_self, function (_q, _j) {
        return _ifTrue_2(_exclamationMarkEqualsSign_2(_i, _j), function () {
          return _do_2(_q, function (_each) {
            return _ifFalse_2(
              _includesBy_3(_seen, _each, _aFunction_2),
              function () {
                return _addInPlace_2(_seen, _each);
              },
            );
          });
        });
      });
      return _nub_2(_difference_2(_p, _seen), _aFunction_2);
    });
  },
], [
  ["uniqueElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVFbGVtZW50cyg9KQoJfQ==",
  function (_self) {
    return _uniqueElements_2(_self, _equalsSign_2);
  },
], [
  ["which"],
  ["self"],
  "eyA6c2VsZiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQlsZXQgZi8wID0gZWFjaC5rZXk7CgkJCQlmKCkuaWZUcnVlIHsKCQkJCQlsZXQgZy8wID0gZWFjaC52YWx1ZTsKCQkJCQlnKCkucmV0dXJuCgkJCQl9CgkJCX07CgkJCW5pbAoJCX0KCX0=",
  function (_self) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_self, function (_each) {
        let _f_0 = _key_1(_each);
        sl.splArityCheck(
          _f_0,
          0,
          "Initializer: _f_0",
        );
        return _ifTrue_2(_f_0(), function () {
          let _g_0 = _value_1(_each);
          sl.splArityCheck(
            _g_0,
            0,
            "Initializer: _g_0",
          );
          return _return_1(_g_0());
        });
      });
      return null;
    });
  },
], [
  ["withCollect"],
  ["self", "aSequence", "aFunction/2"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIDphRnVuY3Rpb24vMiB8CgkJc2VsZi53aXRoQ29sbGVjdFdyYXBwaW5nKGFTZXF1ZW5jZSwgYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _aSequence, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aSequence, _aFunction_2",
    );

    return _withCollectWrapping_3(_self, _aSequence, _aFunction_2);
  },
], [
  ["withCollectInPlace"],
  ["self", "otherCollection", "aFunction/2"],
  "eyA6c2VsZiA6b3RoZXJDb2xsZWN0aW9uIDphRnVuY3Rpb24vMiB8CgkJc2VsZi5pc09mU2FtZVNpemVDaGVjayhvdGhlckNvbGxlY3Rpb24pOwoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJc2VsZltpbmRleF0gOj0gYUZ1bmN0aW9uKHNlbGZbaW5kZXhdLCBvdGhlckNvbGxlY3Rpb25baW5kZXhdKQoJCX0KCX0=",
  function (_self, _otherCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _otherCollection, _aFunction_2",
    );

    _isOfSameSizeCheck_2(_self, _otherCollection);
    return _indicesDo_2(_self, function (_index) {
      return _putInPlace_3(
        _self,
        _index,
        _aFunction_2(_at_2(_self, _index), _at_2(_otherCollection, _index)),
      );
    });
  },
], [
  ["withCollectCrossed"],
  ["self", "aList", "aFunction/2"],
  "eyA6c2VsZiA6YUxpc3QgOmFGdW5jdGlvbi8yIHwKCQlsZXQgYW5zd2VyID0gc2VsZi5uZXcoc2VsZi5zaXplICogYUxpc3Quc2l6ZSk7CgkJbGV0IG5leHRJbmRleCA9IDE7CgkJc2VsZi5kbyB7IDpsZWZ0SXRlbSB8CgkJCWFMaXN0LmRvIHsgOnJpZ2h0SXRlbSB8CgkJCQlhbnN3ZXJbbmV4dEluZGV4XSA6PSBhRnVuY3Rpb24obGVmdEl0ZW0sIHJpZ2h0SXRlbSk7CgkJCQluZXh0SW5kZXggOj0gbmV4dEluZGV4ICsgMQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aList, _aFunction_2",
    );

    let _answer = _new_2(_self, _asterisk_2(_size_1(_self), _size_1(_aList)));
    let _nextIndex = 1n;
    _do_2(_self, function (_leftItem) {
      return _do_2(_aList, function (_rightItem) {
        _putInPlace_3(_answer, _nextIndex, _aFunction_2(_leftItem, _rightItem));
        return _nextIndex = _plusSign_2(_nextIndex, 1n);
      });
    });
    return _answer;
  },
], [
  ["withCollectEqual"],
  ["self", "aList", "aFunction/2"],
  "eyA6c2VsZiA6YUxpc3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlzT2ZTYW1lU2l6ZUNoZWNrKGFMaXN0KTsKCQkxLnRvQXNDb2xsZWN0KHNlbGYuc2l6ZSwgc2VsZikgeyA6aW5kZXggfAoJCQlhRnVuY3Rpb24oc2VsZltpbmRleF0sIGFMaXN0W2luZGV4XSkKCQl9Cgl9",
  function (_self, _aList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aList, _aFunction_2",
    );

    _isOfSameSizeCheck_2(_self, _aList);
    return _toAsCollect_4(1n, _size_1(_self), _self, function (_index) {
      return _aFunction_2(_at_2(_self, _index), _at_2(_aList, _index));
    });
  },
], [
  ["withCollectFolding"],
  ["self", "aCollection", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8yIHwKCQlsZXQgbWF4aW11bVNpemUgPSBzZWxmLnNpemUubWF4KGFDb2xsZWN0aW9uLnNpemUpOwoJCTEudG9Bc0NvbGxlY3QobWF4aW11bVNpemUsIHNlbGYpIHsgOmluZGV4IHwKCQkJYUZ1bmN0aW9uKHNlbGYuYXRGb2xkKGluZGV4KSwgYUNvbGxlY3Rpb24uYXRGb2xkKGluZGV4KSkKCQl9Cgl9",
  function (_self, _aCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aCollection, _aFunction_2",
    );

    let _maximumSize = _max_2(_size_1(_self), _size_1(_aCollection));
    return _toAsCollect_4(1n, _maximumSize, _self, function (_index) {
      return _aFunction_2(
        _atFold_2(_self, _index),
        _atFold_2(_aCollection, _index),
      );
    });
  },
], [
  ["withCollectOrAdaptTo"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQkoYW5PYmplY3QuaXNDb2xsZWN0aW9uICYgewoJCQlhbk9iamVjdC5pc1NlcXVlbmNlCgkJfSkuaWYgewoJCQlzZWxmLndpdGhDb2xsZWN0KGFuT2JqZWN0LCBhRnVuY3Rpb24vMikKCQl9IHsKCQkJYW5PYmplY3QuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzZWxmLCBhRnVuY3Rpb24vMikKCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _if_3(
      _ampersand_2(_isCollection_1(_anObject), function () {
        return _isSequence_1(_anObject);
      }),
      function () {
        return _withCollect_3(_self, _anObject, _aFunction_2);
      },
      function () {
        return _adaptToCollectionAndApply_3(_anObject, _self, _aFunction_2);
      },
    );
  },
], [
  ["withCollectOuter"],
  ["self", "aList", "aFunction/2"],
  "eyA6c2VsZiA6YUxpc3QgOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24vMi5vdXRlcihzZWxmLCBhTGlzdCkKCX0=",
  function (_self, _aList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aList, _aFunction_2",
    );

    return _outer_3(_aFunction_2, _self, _aList);
  },
], [
  ["withCollectTable"],
  ["self", "aList", "aFunction/2"],
  "eyA6c2VsZiA6YUxpc3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoLCBhTGlzdCkKCQl9Cgl9",
  function (_self, _aList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aList, _aFunction_2",
    );

    return _collect_2(_self, function (_each) {
      return _aFunction_2(_each, _aList);
    });
  },
], [
  ["withCollectTruncating"],
  ["self", "aList", "aFunction/2"],
  "eyA6c2VsZiA6YUxpc3QgOmFGdW5jdGlvbi8yIHwKCQkoc2VsZi5zaXplIDwgYUxpc3Quc2l6ZSkuaWYgewoJCQlzZWxmLndpdGhDb2xsZWN0KGFMaXN0LnRha2Uoc2VsZi5zaXplKSwgYUZ1bmN0aW9uLzIpCgkJfSB7CgkJCXNlbGYudGFrZShhTGlzdC5zaXplKS53aXRoQ29sbGVjdChhTGlzdCwgYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  function (_self, _aList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aList, _aFunction_2",
    );

    return _if_3(_lessThanSign_2(_size_1(_self), _size_1(_aList)), function () {
      return _withCollect_3(
        _self,
        _take_2(_aList, _size_1(_self)),
        _aFunction_2,
      );
    }, function () {
      return _withCollect_3(
        _take_2(_self, _size_1(_aList)),
        _aList,
        _aFunction_2,
      );
    });
  },
], [
  ["withCollectWrapping"],
  ["self", "aList", "aFunction/2"],
  "eyA6c2VsZiA6YUxpc3QgOmFGdW5jdGlvbi8yIHwKCQlsZXQgbWF4aW11bVNpemUgPSBzZWxmLnNpemUubWF4KGFMaXN0LnNpemUpOwoJCTFMLnRvQXNDb2xsZWN0KG1heGltdW1TaXplLCBzZWxmKSB7IDppbmRleCB8CgkJCWFGdW5jdGlvbigKCQkJCXNlbGYuYXRXcmFwKGluZGV4KSwKCQkJCWFMaXN0LmF0V3JhcChpbmRleCkKCQkJKQoJCX0KCX0=",
  function (_self, _aList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aList, _aFunction_2",
    );

    let _maximumSize = _max_2(_size_1(_self), _size_1(_aList));
    return _toAsCollect_4(1n, _maximumSize, _self, function (_index) {
      return _aFunction_2(_atWrap_2(_self, _index), _atWrap_2(_aList, _index));
    });
  },
], [
  ["withDo"],
  ["self", "otherCollection", "twoArgFunction/2"],
  "eyA6c2VsZiA6b3RoZXJDb2xsZWN0aW9uIDp0d29BcmdGdW5jdGlvbi8yIHwKCQlzZWxmLmlzT2ZTYW1lU2l6ZUNoZWNrKG90aGVyQ29sbGVjdGlvbik7CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQl0d29BcmdGdW5jdGlvbihzZWxmW2luZGV4XSwgb3RoZXJDb2xsZWN0aW9uW2luZGV4XSkKCQl9Cgl9",
  function (_self, _otherCollection, _twoArgFunction_2) {
    sl.splArityCheck(
      _twoArgFunction_2,
      2,
      "Function definition: _self, _otherCollection, _twoArgFunction_2",
    );

    _isOfSameSizeCheck_2(_self, _otherCollection);
    return _indicesDo_2(_self, function (_index) {
      return _twoArgFunction_2(
        _at_2(_self, _index),
        _at_2(_otherCollection, _index),
      );
    });
  },
], [
  ["withIndexCollect"],
  ["self", "elementAndIndexFunction/2"],
  "eyA6c2VsZiA6ZWxlbWVudEFuZEluZGV4RnVuY3Rpb24vMiB8CgkJbGV0IGFuc3dlciA9IHNlbGYubmV3T2ZTaXplKHNlbGYuc2l6ZSk7CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQlhbnN3ZXJbaW5kZXhdIDo9IGVsZW1lbnRBbmRJbmRleEZ1bmN0aW9uKHNlbGZbaW5kZXhdLCBpbmRleCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _elementAndIndexFunction_2) {
    sl.splArityCheck(
      _elementAndIndexFunction_2,
      2,
      "Function definition: _self, _elementAndIndexFunction_2",
    );

    let _answer = _newOfSize_2(_self, _size_1(_self));
    _indicesDo_2(_self, function (_index) {
      return _putInPlace_3(
        _answer,
        _index,
        _elementAndIndexFunction_2(_at_2(_self, _index), _index),
      );
    });
    return _answer;
  },
], [
  ["withIndexCollectInPlace"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJc2VsZltpbmRleF0gOj0gYUZ1bmN0aW9uKHNlbGZbaW5kZXhdLCBpbmRleCkKCQl9OwoJCXNlbGYKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    _indicesDo_2(_self, function (_index) {
      return _putInPlace_3(
        _self,
        _index,
        _aFunction_2(_at_2(_self, _index), _index),
      );
    });
    return _self;
  },
], [
  ["withWithCollect"],
  ["self", "aSequence", "anotherSequence", "aFunction/3"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIDphbm90aGVyU2VxdWVuY2UgOmFGdW5jdGlvbi8zIHwKCQlsZXQgbWF4aW11bVNpemUgPSBbc2VsZiwgYVNlcXVlbmNlLCBhbm90aGVyU2VxdWVuY2VdLmNvbGxlY3Qoc2l6ZS8xKS5tYXg7CgkJMS50b0FzQ29sbGVjdChtYXhpbXVtU2l6ZSwgc2VsZikgeyA6aW5kZXggfAoJCQlhRnVuY3Rpb24oc2VsZi5hdFdyYXAoaW5kZXgpLCBhU2VxdWVuY2UuYXRXcmFwKGluZGV4KSwgYW5vdGhlclNlcXVlbmNlLmF0V3JhcChpbmRleCkpCgkJfQoJfQ==",
  function (_self, _aSequence, _anotherSequence, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aSequence, _anotherSequence, _aFunction_3",
    );

    let _maximumSize = _max_1(
      _collect_2([_self, _aSequence, _anotherSequence], _size_1),
    );
    return _toAsCollect_4(1n, _maximumSize, _self, function (_index) {
      return _aFunction_3(
        _atWrap_2(_self, _index),
        _atWrap_2(_aSequence, _index),
        _atWrap_2(_anotherSequence, _index),
      );
    });
  },
], [
  ["withWithDo"],
  ["self", "aList", "anotherList", "aFunction/3"],
  "eyA6c2VsZiA6YUxpc3QgOmFub3RoZXJMaXN0IDphRnVuY3Rpb24vMyB8CgkJc2VsZi5pc09mU2FtZVNpemVDaGVjayhhTGlzdCk7CgkJc2VsZi5pc09mU2FtZVNpemVDaGVjayhhbm90aGVyTGlzdCk7CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQlhRnVuY3Rpb24oc2VsZltpbmRleF0sIGFMaXN0W2luZGV4XSwgYW5vdGhlckxpc3RbaW5kZXhdKQoJCX0KCX0=",
  function (_self, _aList, _anotherList, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aList, _anotherList, _aFunction_3",
    );

    _isOfSameSizeCheck_2(_self, _aList);
    _isOfSameSizeCheck_2(_self, _anotherList);
    return _indicesDo_2(_self, function (_index) {
      return _aFunction_3(
        _at_2(_self, _index),
        _at_2(_aList, _index),
        _at_2(_anotherList, _index),
      );
    });
  },
], [
  ["withWithWithCollect"],
  ["a", "b", "c", "d", "f/4"],
  "eyA6YSA6YiA6YyA6ZCA6Zi80IHwKCQlsZXQgbiA9IFthLCBiLCBjLCBkXS5jb2xsZWN0KHNpemUvMSkubWF4OwoJCTEudG9Bc0NvbGxlY3QobiwgYSkgeyA6aSB8CgkJCWYoYS5hdFdyYXAoaSksIGIuYXRXcmFwKGkpLCBjLmF0V3JhcChpKSwgZC5hdFdyYXAoaSkpCgkJfQoJfQ==",
  function (_a, _b, _c, _d, _f_4) {
    sl.splArityCheck(
      _f_4,
      4,
      "Function definition: _a, _b, _c, _d, _f_4",
    );

    let _n = _max_1(_collect_2([_a, _b, _c, _d], _size_1));
    return _toAsCollect_4(1n, _n, _a, function (_i) {
      return _f_4(
        _atWrap_2(_a, _i),
        _atWrap_2(_b, _i),
        _atWrap_2(_c, _i),
        _atWrap_2(_d, _i),
      );
    });
  },
], [
  ["withWithWithWithCollect"],
  ["a", "b", "c", "d", "e", "f/5"],
  "eyA6YSA6YiA6YyA6ZCA6ZSA6Zi81IHwKCQlsZXQgbiA9IFthLCBiLCBjLCBkLCBlXS5jb2xsZWN0KHNpemUvMSkubWF4OwoJCTEudG9Bc0NvbGxlY3QobiwgYSkgeyA6aSB8CgkJCWYoYS5hdFdyYXAoaSksIGIuYXRXcmFwKGkpLCBjLmF0V3JhcChpKSwgZC5hdFdyYXAoaSksIGUuYXRXcmFwKGkpKQoJCX0KCX0=",
  function (_a, _b, _c, _d, _e, _f_5) {
    sl.splArityCheck(
      _f_5,
      5,
      "Function definition: _a, _b, _c, _d, _e, _f_5",
    );

    let _n = _max_1(_collect_2([_a, _b, _c, _d, _e], _size_1));
    return _toAsCollect_4(1n, _n, _a, function (_i) {
      return _f_5(
        _atWrap_2(_a, _i),
        _atWrap_2(_b, _i),
        _atWrap_2(_c, _i),
        _atWrap_2(_d, _i),
        _atWrap_2(_e, _i),
      );
    });
  },
], [
  ["withoutLeadingZeroes"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJKG4gPSAwKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IGkgPSBzZWxmLmRldGVjdEluZGV4KGlzTm9uWmVyby8xKTsKCQkJaS5pc05pbC5pZiB7CgkJCQlzZWxmWzFdLmlzWmVyby5pZiB7CgkJCQkJc2VsZi5jb3B5RnJvbVRvKDEsIDEpCgkJCQl9IHsKCQkJCQlzZWxmCgkJCQl9CgkJCX0gewoJCQkJc2VsZi5jb3B5RnJvbVRvKGksIHNlbGYuc2l6ZSkKCQkJfQoJCX0KCX0=",
  function (_self) {
    let _n = _size_1(_self);
    return _if_3(_equalsSign_2(_n, 0n), function () {
      return _self;
    }, function () {
      let _i = _detectIndex_2(_self, _isNonZero_1);
      return _if_3(_isNil_1(_i), function () {
        return _if_3(_isZero_1(_at_2(_self, 1n)), function () {
          return _copyFromTo_3(_self, 1n, 1n);
        }, function () {
          return _self;
        });
      }, function () {
        return _copyFromTo_3(_self, _i, _size_1(_self));
      });
    });
  },
], [
  ["withoutTrailing"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBuID0gc2VsZi5zaXplOwoJCXsKCQkJbiA+PSAyICYgewoJCQkJYUZ1bmN0aW9uKHNlbGZbbl0pCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCW4gOj0gbiAtIDEKCQl9OwoJCShuID0gc2VsZi5zaXplKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5jb3B5RnJvbVRvKDEsIG4pCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _n = _size_1(_self);
    _whileTrue_2(function () {
      return _ampersand_2(_greaterThanSignEqualsSign_2(_n, 2n), function () {
        return _aFunction_1(_at_2(_self, _n));
      });
    }, function () {
      return _n = _hyphenMinus_2(_n, 1n);
    });
    return _if_3(_equalsSign_2(_n, _size_1(_self)), function () {
      return _self;
    }, function () {
      return _copyFromTo_3(_self, 1n, _n);
    });
  },
]]);
_declareMethodList_3(["@Sequence"], "Sequence", [[
  ["applyBinaryMathOperatorInPlace"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc051bWJlci5pZiB7CgkJCXNlbGYuY29sbGVjdCEgeyA6ZWFjaCB8CgkJCQlhRnVuY3Rpb24oZWFjaCwgYW5PYmplY3QpCgkJCX0KCQl9IHsKCQkJc2VsZi53aXRoQ29sbGVjdCEoYW5PYmplY3QsIGFGdW5jdGlvbi8yKQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _if_3(_isNumber_1(_anObject), function () {
      return _collectInPlace_2(_self, function (_each) {
        return _aFunction_2(_each, _anObject);
      });
    }, function () {
      return _withCollectInPlace_3(_self, _anObject, _aFunction_2);
    });
  },
], [
  ["divideInPlace", "solidusEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFwcGx5QmluYXJ5TWF0aE9wZXJhdG9yIShzZWxmLCBhbk9iamVjdCwgLykKCX0=",
  function (_self, _anObject) {
    return _applyBinaryMathOperatorInPlace_3(_self, _anObject, _solidus_2);
  },
], [
  ["plusInPlace", "plusSignEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFwcGx5QmluYXJ5TWF0aE9wZXJhdG9yIShzZWxmLCBhbk9iamVjdCwgKykKCX0=",
  function (_self, _anObject) {
    return _applyBinaryMathOperatorInPlace_3(_self, _anObject, _plusSign_2);
  },
], [
  ["subtractInPlace", "hyphenMinusEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFwcGx5QmluYXJ5TWF0aE9wZXJhdG9yIShzZWxmLCBhbk9iamVjdCwgLSkKCX0=",
  function (_self, _anObject) {
    return _applyBinaryMathOperatorInPlace_3(_self, _anObject, _hyphenMinus_2);
  },
], [
  ["timesInPlace", "asteriskEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFwcGx5QmluYXJ5TWF0aE9wZXJhdG9yIShzZWxmLCBhbk9iamVjdCwgKikKCX0=",
  function (_self, _anObject) {
    return _applyBinaryMathOperatorInPlace_3(_self, _anObject, _asterisk_2);
  },
]]);
_declareMethodList_3(["Integer"], "Sequence", [[
  ["binaryDetectIndex"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlsZXQgbG93ID0gMTsKCQkJbGV0IGhpZ2ggPSBzZWxmOwoJCQl7CgkJCQlsb3cgPD0gaGlnaAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlsZXQgbWlkID0gKGxvdyArIGhpZ2gpIC8vIDI7CgkJCQlhRnVuY3Rpb24obWlkKS5pZiB7CgkJCQkJaGlnaCA6PSBtaWQgLSAxCgkJCQl9IHsKCQkJCQlsb3cgOj0gbWlkICsgMQoJCQkJfQoJCQl9OwoJCQlsb3cKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _low = 1n;
      let _high = _self;
      _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_low, _high);
      }, function () {
        let _mid = _solidusSolidus_2(_plusSign_2(_low, _high), 2n);
        return _if_3(_aFunction_1(_mid), function () {
          return _high = _hyphenMinus_2(_mid, 1n);
        }, function () {
          return _low = _plusSign_2(_mid, 1n);
        });
      });
      return _low;
    });
  },
], [
  ["equispacedTriples"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZXF1aXNwYWNlZFRyaXBsZXNEbyB7IDppIDpqIDprIHwKCQkJYW5zd2VyLmFkZCEoW2ksIGosIGtdKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    _equispacedTriplesDo_2(_self, function (_i, _j, _k) {
      return _addInPlace_2(_answer, [_i, _j, _k]);
    });
    return _answer;
  },
], [
  ["equispacedTriplesDo"],
  ["self", "aFunction/3"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzMgfAoJCTEudG9EbyhzZWxmIC8vIDIpIHsgOm0gfAoJCQlsZXQgbiA9IHNlbGYgLSAoMiAqIG0pOwoJCQkxLnRvRG8obikgeyA6aSB8CgkJCQlsZXQgaiA9IGkgKyBtOwoJCQkJbGV0IGsgPSBpICsgKDIgKiBtKTsKCQkJCWFGdW5jdGlvbihpLCBqLCBrKQoJCQl9CgkJfQoJfQ==",
  function (_self, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aFunction_3",
    );

    return _toDo_3(1n, _solidusSolidus_2(_self, 2n), function (_m) {
      let _n = _hyphenMinus_2(_self, _asterisk_2(2n, _m));
      return _toDo_3(1n, _n, function (_i) {
        let _j = _plusSign_2(_i, _m);
        let _k = _plusSign_2(_i, _asterisk_2(2n, _m));
        return _aFunction_3(_i, _j, _k);
      });
    });
  },
], [
  ["from"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hdChzZWxmKQoJfQ==",
  function (_self, _operand) {
    return _at_2(_operand, _self);
  },
], [
  ["partIndex"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hdFN5bW1ldHJpY2FsKHNlbGYpCgl9",
  function (_self, _operand) {
    return _atSymmetrical_2(_operand, _self);
  },
], [
  ["toAsCollect"],
  ["self", "stop", "model", "aFunction/1"],
  "eyA6c2VsZiA6c3RvcCA6bW9kZWwgOmFGdW5jdGlvbi8xIHwKCQlsZXQgYW5zd2VyU2l6ZSA9IHN0b3AgLSBzZWxmICsgMUw7CgkJbGV0IGFuc3dlciA9IG1vZGVsLm5ld09mU2l6ZShhbnN3ZXJTaXplKTsKCQkxTC50b0RvKGFuc3dlclNpemUpIHsgOmluZGV4IHwKCQkJYW5zd2VyW2luZGV4XSA6PSBhRnVuY3Rpb24oaW5kZXggKyBzZWxmIC0gMUwpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _stop, _model, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _stop, _model, _aFunction_1",
    );

    let _answerSize = _plusSign_2(_hyphenMinus_2(_stop, _self), 1n);
    let _answer = _newOfSize_2(_model, _answerSize);
    _toDo_3(1n, _answerSize, function (_index) {
      return _putInPlace_3(
        _answer,
        _index,
        _aFunction_1(_hyphenMinus_2(_plusSign_2(_index, _self), 1n)),
      );
    });
    return _answer;
  },
], [
  ["tuplesIndicesDo"],
  ["k", "n", "f/1"],
  "eyA6ayA6biA6Zi8xIHwKCQkoCgkJCXsgWzFMIC4uIGtdIH0gISBuCgkJKS50dXBsZXNEbyhmLzEpCgl9",
  function (_k, _n, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _k, _n, _f_1",
    );

    return _tuplesDo_2(
      _exclamationMark_2(function () {
        return _listRange_2(1n, _k);
      }, _n),
      _f_1,
    );
  },
]]);
_declareMethodList_3(["@Object"], "Sequence", [[
  ["isSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
]]);
