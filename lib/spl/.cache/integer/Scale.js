_declareType_6("Scale", false, "Scale", ["@Object", "@Store"], [
  "intervals",
  "description",
  "startIndex",
], "List");
_declareMethodList_3(["Scale"], "Scale", [[
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBbMExdICsrIHNlbGYuaW50ZXJ2YWxzLnByZWZpeFN1bSAqIDNMOwoJCVsKCQkJaS5jb2xsZWN0IHsgOnggfAoJCQkJTGluZShbeCAtMUw7IHggMUxdKQoJCQl9LAoJCQlMaW5lKFtpLm1pbiAwTDsgaS5tYXggMExdKQoJCV0uTGluZURyYXdpbmcoCgkJCSgKCQkJCWhlaWdodDogNTBMCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _asterisk_2(
      _plusSignPlusSign_2([0n], _prefixSum_1(_intervals_1(_self))),
      3n,
    );
    return _LineDrawing_2([
      _collect_2(
        _i,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _Line_1([[_x, -1n], [_x, 1n]]);
        }, ["x"]),
      ),
      _Line_1([[_min_1(_i), 0n], [_max_1(_i), 0n]]),
    ], _Record_1([["height", 50n]]));
  }, ["self"]),
], [
  ["degreeToKey"],
  ["scale", "operand"],
  "eyA6c2NhbGUgOm9wZXJhbmQgfAoJCW9wZXJhbmQuYXROdW1iZXJPckVsZW1lbnR3aXNlIHsgOnNjYWxlRGVncmVlIHwKCQkJc2NhbGUuZnJhY3Rpb25hbERlZ3JlZVRvS2V5KHNjYWxlRGVncmVlKQoJCX0KCX0=",
  sl.annotateFunction(function (_scale, _operand) {
    /* Statements */
    return _atNumberOrElementwise_2(
      _operand,
      sl.annotateFunction(function (_scaleDegree) {
        /* Statements */
        return _fractionalDegreeToKey_2(_scale, _scaleDegree);
      }, ["scaleDegree"]),
    );
  }, ["scale", "operand"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaW5lRHJhd2luZy5kcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_LineDrawing_1(_self));
  }, ["self"]),
], [
  ["fractionalDegreeToKey"],
  ["self", "scaleDegree"],
  "eyA6c2VsZiA6c2NhbGVEZWdyZWUgfAoJCWxldCBhY2NpZGVudGFsID0gKHNjYWxlRGVncmVlLmZyYWN0aW9uYWxQYXJ0ICogMTApLnJvdW5kOwoJCShhY2NpZGVudGFsID4gNSkuaWZUcnVlIHsKCQkJYWNjaWRlbnRhbCA6PSAoMTAgLSBhY2NpZGVudGFsKS5uZWdhdGUKCQl9OwoJCXNlbGYuaW50ZWdlckRlZ3JlZVRvS2V5KHNjYWxlRGVncmVlLnJvdW5kLCBhY2NpZGVudGFsKQoJfQ==",
  sl.annotateFunction(function (_self, _scaleDegree) {
    /* Statements */
    let _accidental = _round_1(
      _asterisk_2(_fractionalPart_1(_scaleDegree), 10n),
    );
    _ifTrue_2(
      _greaterThanSign_2(_accidental, 5n),
      sl.annotateFunction(function () {
        /* Statements */
        return _accidental = _negate_1(_hyphenMinus_2(10n, _accidental));
      }, []),
    );
    return _integerDegreeToKey_3(_self, _round_1(_scaleDegree), _accidental);
  }, ["self", "scaleDegree"]),
], [
  ["integerDegreeToKey"],
  ["self", "scaleDegree", "accidental"],
  "eyA6c2VsZiA6c2NhbGVEZWdyZWUgOmFjY2lkZW50YWwgfAoJCWxldCBzdGVwc1Blck9jdGF2ZSA9IHNlbGYudHVuaW5nU2l6ZTsKCQlsZXQgdHVuaW5nSW5kaWNlcyA9IHNlbGYudHVuaW5nSW5kaWNlczsKCQlsZXQgYmFzZUtleSA9ICgKCQkJc3RlcHNQZXJPY3RhdmUKCQkJKiAoKHNjYWxlRGVncmVlIC0gMSkucXVvdGllbnRCeShzZWxmLnNpemUsIGZsb29yLzEpKQoJCSkgKyB0dW5pbmdJbmRpY2VzLmF0V3JhcChzY2FsZURlZ3JlZSk7CgkJKGFjY2lkZW50YWwgPSAwKS5pZiB7CgkJCWJhc2VLZXkKCQl9IHsKCQkJYmFzZUtleSArIChhY2NpZGVudGFsICogKDEyIC8gc3RlcHNQZXJPY3RhdmUpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _scaleDegree, _accidental) {
    /* Statements */
    let _stepsPerOctave = _tuningSize_1(_self);
    let _tuningIndices = _tuningIndices_1(_self);
    let _baseKey = _plusSign_2(
      _asterisk_2(
        _stepsPerOctave,
        _quotientBy_3(
          _hyphenMinus_2(_scaleDegree, 1n),
          _size_1(_self),
          _floor_1,
        ),
      ),
      _atWrap_2(_tuningIndices, _scaleDegree),
    );
    return _if_3(
      _equalsSign_2(_accidental, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _baseKey;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _baseKey,
          _asterisk_2(_accidental, _solidus_2(12n, _stepsPerOctave)),
        );
      }, []),
    );
  }, ["self", "scaleDegree", "accidental"]),
], [
  ["intervalClass"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmludGVydmFsc0J5KGFuSW50ZWdlcikubnViLnNvcnQKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _sort_1(_nub_1(_intervalsBy_2(_self, _anInteger)));
  }, ["self", "anInteger"]),
], [
  ["intervalClasses"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50b0NvbGxlY3Qoc2VsZi5zaXplKSB7IDplYWNoIHwKCQkJc2VsZi5pbnRlcnZhbENsYXNzKGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _intervalClass_2(_self, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["intervalVariety"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hdEludGVnZXJPckVsZW1lbnR3aXNlIHsgOmFuSW50ZWdlciB8CgkJCXNlbGYuaW50ZXJ2YWxDbGFzcyhhbkludGVnZXIpLnNpemUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _atIntegerOrElementwise_2(
      _operand,
      sl.annotateFunction(function (_anInteger) {
        /* Statements */
        return _size_1(_intervalClass_2(_self, _anInteger));
      }, ["anInteger"]),
    );
  }, ["self", "operand"]),
], [
  ["intervalsBy"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNCZXR3ZWVuKDEsIHNlbGYuc2l6ZSkuaWYgewoJCQlsZXQgaW50ZXJ2YWxzID0gc2VsZi5pbnRlcnZhbHM7CgkJCWxldCBrID0gYW5JbnRlZ2VyIC0gMTsKCQkJMS50b0NvbGxlY3Qoc2VsZi5zaXplKSB7IDppIHwKCQkJCWkudG8oaSArIGspLnN1bSB7IDpqIHwKCQkJCQlpbnRlcnZhbHMuYXRXcmFwKGopCgkJCQl9CgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignaW50ZXJ2YWxzQnk6IGludmFsaWQgc3RlcCBzaXplJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isBetween_3(_anInteger, 1n, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        let _intervals = _intervals_1(_self);
        let _k = _hyphenMinus_2(_anInteger, 1n);
        return _toCollect_3(
          1n,
          _size_1(_self),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _sum_2(
              _to_2(_i, _plusSign_2(_i, _k)),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _atWrap_2(_intervals, _j);
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "intervalsBy: invalid step size");
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["isBinaryScale", "isBinary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGVwQXJpdHkgPSAyTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_stepArity_1(_self), 2n);
  }, ["self"]),
], [
  ["isImproper"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Byb3Blci5ub3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isProper_1(_self));
  }, ["self"]),
], [
  ["isMomentOfSymmetry"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG9Db2xsZWN0KHNlbGYuc2l6ZSAtIDFMKSB7IDplYWNoIHwKCQkJc2VsZi5pbnRlcnZhbENsYXNzKGVhY2gpCgkJfS5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLnNpemUgPSAyTAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _toCollect_3(
        1n,
        _hyphenMinus_2(_size_1(_self), 1n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _intervalClass_2(_self, _each);
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_size_1(_each), 2n);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isProper"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnZhbENsYXNzZXMuaXNTb3J0ZWRCeSB7IDpwIDpxIHwKCQkJcC5hbGxTYXRpc2Z5IHsgOmkgfAoJCQkJcS5hbGxTYXRpc2Z5IHsgOmogfAoJCQkJCWkgPD0gagoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSortedBy_2(
      _intervalClasses_1(_self),
      sl.annotateFunction(function (_p, _q) {
        /* Statements */
        return _allSatisfy_2(
          _p,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _allSatisfy_2(
              _q,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _lessThanSignEqualsSign_2(_i, _j);
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, ["p", "q"]),
    );
  }, ["self"]),
], [
  ["isStrictlyProper"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnZhbENsYXNzZXMuaXNTb3J0ZWRCeSB7IDpwIDpxIHwKCQkJcC5hbGxTYXRpc2Z5IHsgOmkgfAoJCQkJcS5hbGxTYXRpc2Z5IHsgOmogfAoJCQkJCWkgPCBqCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSortedBy_2(
      _intervalClasses_1(_self),
      sl.annotateFunction(function (_p, _q) {
        /* Statements */
        return _allSatisfy_2(
          _p,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _allSatisfy_2(
              _q,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _lessThanSign_2(_i, _j);
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, ["p", "q"]),
    );
  }, ["self"]),
], [
  ["isTernary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGVwQXJpdHkgPSAzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_stepArity_1(_self), 3n);
  }, ["self"]),
], [
  ["nameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZXNjcmlwdGlvbi5zcGxpdE9uKCcsICcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splitOn_2(_description_1(_self), ", ");
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnZhbHMuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_intervals_1(_self));
  }, ["self"]),
], [
  ["stepArity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnZhbHMubnViLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_nub_1(_intervals_1(_self)));
  }, ["self"]),
], [
  ["textDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9wZW5pbmcgPSAn4pScJzsKCQlsZXQgc2VwYXJhdG9yID0gJ+KUvCc7CgkJbGV0IGNsb3NpbmcgPSAn4pSkJzsKCQlsZXQgZGFzaCA9ICfilIAnOwoJCVsKCQkJb3BlbmluZywKCQkJc2VsZi5pbnRlcnZhbHMuY29sbGVjdCB7IDplYWNoIHwKCQkJCUxpc3QoZWFjaCAtIDEsIGRhc2gpCgkJCX0uaW50ZXJzcGVyc2Uoc2VwYXJhdG9yKSwKCQkJY2xvc2luZwoJCV0uc3RyaW5nSm9pbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _opening = "├";
    let _separator = "┼";
    let _closing = "┤";
    let _dash = "─";
    return _stringJoin_1([
      _opening,
      _intersperse_2(
        _collect_2(
          _intervals_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _List_2(_hyphenMinus_2(_each, 1n), _dash);
          }, ["each"]),
        ),
        _separator,
      ),
      _closing,
    ]);
  }, ["self"]),
], [
  ["tuningIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN1bSA9IHNlbGYuc3RhcnRJbmRleDsKCQlsZXQgYW5zd2VyID0gW3N1bV07CgkJbGV0IHR1bmluZ1NpemUgPSBzZWxmLnR1bmluZ1NpemU7CgkJc2VsZi5pbnRlcnZhbHMuYWxsQnV0TGFzdERvIHsgOmVhY2ggfAoJCQlzdW0gOj0gKHN1bSArIGVhY2gpLm1vZCh0dW5pbmdTaXplLCAxKTsKCQkJYW5zd2VyLmFkZCEoc3VtKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _sum = _startIndex_1(_self);
    let _answer = [_sum];
    let _tuningSize = _tuningSize_1(_self);
    _allButLastDo_2(
      _intervals_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _sum = _mod_3(_plusSign_2(_sum, _each), _tuningSize, 1n);
        return _addInPlace_2(_answer, _sum);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["tuningSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnZhbHMuc3VtCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_intervals_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Scale", [[
  ["Scale"],
  ["intervals", "description", "startIndex"],
  "eyA6aW50ZXJ2YWxzIDpkZXNjcmlwdGlvbiA6c3RhcnRJbmRleCB8CgkJdW5jaGVja2VkU2NhbGUoaW50ZXJ2YWxzLCBkZXNjcmlwdGlvbiwgc3RhcnRJbmRleCkKCX0=",
  sl.annotateFunction(function (_intervals, _description, _startIndex) {
    /* Statements */
    return _uncheckedScale_3(_intervals, _description, _startIndex);
  }, ["intervals", "description", "startIndex"]),
], [
  ["Scale"],
  ["intervals", "description"],
  "eyA6aW50ZXJ2YWxzIDpkZXNjcmlwdGlvbiB8CgkJU2NhbGUoaW50ZXJ2YWxzLCBkZXNjcmlwdGlvbiwgMSkKCX0=",
  sl.annotateFunction(function (_intervals, _description) {
    /* Statements */
    return _Scale_3(_intervals, _description, 1n);
  }, ["intervals", "description"]),
], [
  ["Scale", "asScale"],
  ["intervals"],
  "eyA6aW50ZXJ2YWxzIHwKCQlTY2FsZShpbnRlcnZhbHMsICcqdW5kZXNjcmliZWQgc2NhbGUqJywgMSkKCX0=",
  sl.annotateFunction(function (_intervals) {
    /* Statements */
    return _Scale_3(_intervals, "*undescribed scale*", 1n);
  }, ["intervals"]),
]]);
_declareMethodList_3(["String"], "Scale", [[
  ["namedScale"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlcnMgPSBzZWxmLm5hbWVkU2NhbGVMaXN0OwoJCShhbnN3ZXJzLnNpemUgIT0gMSkuaWYgewoJCQlzZWxmLmVycm9yKCduYW1lZFNjYWxlOiBubyBzdWNoIHNpbmd1bGFyIHNjYWxlJykKCQl9IHsKCQkJYW5zd2Vyc1sxXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answers = _namedScaleList_1(_self);
    return _if_3(
      _exclamationMarkEqualsSign_2(_size_1(_answers), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedScale: no such singular scale");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_answers, 1n);
      }, []),
    );
  }, ["self"]),
], [
  ["namedScaleList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHN5c3RlbS5zY2FsYVNjYWxlQXJjaGl2ZS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2gubmFtZUxpc3QuaW5jbHVkZXMoc2VsZikKCQl9OwoJCWFuc3dlci5pc0VtcHR5LmlmIHsKCQkJc2VsZi5lcnJvcignbmFtZWRTY2FsZUxpc3Q6IG5vIHN1Y2ggc2NhbGUnKQoJCX0gewoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _select_2(
      _scalaScaleArchive_1(_system),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_nameList_1(_each), _self);
      }, ["each"]),
    );
    return _if_3(
      _isEmpty_1(_answer),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedScaleList: no such scale");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Scale", [[
  ["scaleNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLnNjYWxhU2NhbGVBcmNoaXZlCgkJLmRldGVjdCB7IDplYWNoIHwKCQkJZWFjaC5pbnRlcnZhbHMgPSBzZWxmCgkJfS5uYW1lTGlzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nameList_1(
      _detect_2(
        _scalaScaleArchive_1(_system),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_intervals_1(_each), _self);
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["scaleNameList"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCXNlbGYuc2NhbGVOYW1lTGlzdC50YWtlKGNvdW50KQoJfQ==",
  sl.annotateFunction(function (_self, _count) {
    /* Statements */
    return _take_2(_scaleNameList_1(_self), _count);
  }, ["self", "count"]),
]]);
_declareMethodList_3(["@Number"], "Scale", [[
  ["momentOfSymmetry"],
  ["generator", "period", "maxDepth"],
  "eyA6Z2VuZXJhdG9yIDpwZXJpb2QgOm1heERlcHRoIHwKCQlsZXQgaSA9IGdlbmVyYXRvcjsKCQlsZXQgaiA9IHBlcmlvZCAtIGdlbmVyYXRvcjsKCQlsZXQgbmV4dFBhaXIgPSB7IDpwYWlyIHwKCQkJbGV0IFtpLCBqXSA9IHBhaXI7CgkJCShpIDwgaikuaWYgeyBbaSwgaiAtIGldIH0geyBbaSAtIGosIGpdIH0KCQl9OwoJCWxldCBkZXB0aCA9IDE7CgkJbGV0IGFuc3dlciA9IFtbaSwgal1dOwoJCXsKCQkJbGV0IHByZXZpb3VzTGV2ZWwgPSBhbnN3ZXIubGFzdDsKCQkJbGV0IGsgPSBpLm1heChqKTsKCQkJbGV0IFtwLCBxXSA9IFtpLCBqXS5uZXh0UGFpcjsKCQkJbGV0IG5leHRMZXZlbCA9IHByZXZpb3VzTGV2ZWwuY29weVJlcGxhY2VBbGxXaXRoKFtrXSwgW3AsIHFdKTsKCQkJW2ksIGpdIDo9IFtwLCBxXTsKCQkJZGVwdGggOj0gZGVwdGggKyAxOwoJCQkoIGkgfiBqIHwgeyBpIH4gMCB9IHwgeyBqIH4gMCB9IHwgeyBkZXB0aCA+IG1heERlcHRoIH0gKS5pZiB7CgkJCQlmYWxzZQoJCQl9IHsKCQkJCWFuc3dlci5hZGQhKG5leHRMZXZlbCk7CgkJCQl0cnVlCgkJCX0KCQl9LndoaWxlVHJ1ZTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_generator, _period, _maxDepth) {
    /* Statements */
    let _i = _generator;
    let _j = _hyphenMinus_2(_period, _generator);
    let _nextPair_1 = sl.annotateFunction(function (_pair) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_pair, 2n);
      let _i = _at_2(__SplVar1, 1n);
      let _j = _at_2(__SplVar1, 2n);
      return _if_3(
        _lessThanSign_2(_i, _j),
        sl.annotateFunction(function () {
          /* Statements */
          return [_i, _hyphenMinus_2(_j, _i)];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return [_hyphenMinus_2(_i, _j), _j];
        }, []),
      );
    }, ["pair"]);
    sl.splArityCheck(_nextPair_1, 1, "Initializer: _nextPair_1");
    let _depth = 1n;
    let _answer = [[_i, _j]];
    _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      let _previousLevel = _last_1(_answer);
      let _k = _max_2(_i, _j);
      let __SplVar2 = _assertIsOfSize_2(_nextPair_1([_i, _j]), 2n);
      let _p = _at_2(__SplVar2, 1n);
      let _q = _at_2(__SplVar2, 2n);
      let _nextLevel = _copyReplaceAllWith_3(_previousLevel, [_k], [_p, _q]);
      _nullaryApply_1(sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = [_p, _q];
        _i = _at_2(__SplVar3, 1n);
        return _j = _at_2(__SplVar3, 2n);
      }, []));
      _depth = _plusSign_2(_depth, 1n);
      return _if_3(
        _verticalLine_2(
          _verticalLine_2(
            _verticalLine_2(
              _tilde_2(_i, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _tilde_2(_i, 0n);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _tilde_2(_j, 0n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_depth, _maxDepth);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return false;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _addInPlace_2(_answer, _nextLevel);
          return true;
        }, []),
      );
    }, []));
    return _answer;
  }, ["generator", "period", "maxDepth"]),
], [
  ["momentOfSymmetry"],
  ["generator", "period"],
  "eyA6Z2VuZXJhdG9yIDpwZXJpb2QgfAoJCW1vbWVudE9mU3ltbWV0cnkoZ2VuZXJhdG9yLCBwZXJpb2QsIDI0KQoJfQ==",
  sl.annotateFunction(function (_generator, _period) {
    /* Statements */
    return _momentOfSymmetry_3(_generator, _period, 24n);
  }, ["generator", "period"]),
], [
  ["momentOfSymmetryPattern"],
  ["generator", "period", "alpha", "beta"],
  "eyA6Z2VuZXJhdG9yIDpwZXJpb2QgOmFscGhhIDpiZXRhIHwKCQlsZXQgeCA9IHBlcmlvZCAtIGdlbmVyYXRvcjsKCQlsZXQgeSA9IHBlcmlvZCAtICh4ICogMik7CgkJbW9tZW50T2ZTeW1tZXRyeVh5KHgsIHksIGFscGhhLCBiZXRhKQoJfQ==",
  sl.annotateFunction(function (_generator, _period, _alpha, _beta) {
    /* Statements */
    let _x = _hyphenMinus_2(_period, _generator);
    let _y = _hyphenMinus_2(_period, _asterisk_2(_x, 2n));
    return _momentOfSymmetryXy_4(_x, _y, _alpha, _beta);
  }, ["generator", "period", "alpha", "beta"]),
], [
  ["momentOfSymmetryPattern"],
  ["generator", "period"],
  "eyA6Z2VuZXJhdG9yIDpwZXJpb2QgfAoJCWdlbmVyYXRvci5tb21lbnRPZlN5bW1ldHJ5UGF0dGVybihwZXJpb2QsICdMJywgJ3MnKQoJfQ==",
  sl.annotateFunction(function (_generator, _period) {
    /* Statements */
    return _momentOfSymmetryPattern_4(_generator, _period, "L", "s");
  }, ["generator", "period"]),
], [
  ["momentOfSymmetryXy"],
  ["x", "y", "l", "s"],
  "eyA6eCA6eSA6bCA6cyB8CgkJbGV0IGFuc3dlciA9ICcnOwoJCSh4ID0gMSB8IHsgeSA9IDEgfSkuaWYgewoJCQkoeCA9IDEgJiB7IHkgPSAxIH0pLmlmIHsKCQkJCWFuc3dlciA6PSBsICsrIHMKCQkJfSB7CgkJCQkoeCA9IDEgJiB7IHkgPiAxIH0pLmlmIHsKCQkJCQlhbnN3ZXIgOj0gW2wsIExpc3QoeSwgcyldLnN0cmluZ0pvaW4KCQkJCX0gewoJCQkJCSh4ID4gMSAmIHsgeSA9IDEgfSkuaWYgewoJCQkJCQlhbnN3ZXIgOj0gW0xpc3QoeCwgbCksIHNdLnN0cmluZ0pvaW4KCQkJCQl9IHsKCQkJCQkJJ21vbWVudE9mU3ltbWV0cnlYeScuZXJyb3IKCQkJCQl9CgkJCQl9CgkJCX0KCQl9IHsKCQkJbGV0IGsgPSB4LmdjZCh5KTsKCQkJKGsgIT0gMSkuaWYgewoJCQkJbGV0IG0gPSBtb21lbnRPZlN5bW1ldHJ5WHkoeCAvLyBrLCB5IC8vIGssIGwsIHMpOwoJCQkJYW5zd2VyIDo9IExpc3QoaywgbSkuc3RyaW5nSm9pbgoJCQl9IHsKCQkJCShrID0gMSkuaWYgewoJCQkJCWxldCBtMSA9IG1pbih4LCB5KTsKCQkJCQlsZXQgbTIgPSBtYXgoeCwgeSk7CgkJCQkJbGV0IHogPSBtMiAlIG0xOwoJCQkJCWxldCB3ID0gbTEgLSB6OwoJCQkJCWxldCBwcmVzY2FsZSA9IG1vbWVudE9mU3ltbWV0cnlYeSh6LCB3LCBsLCBzKTsKCQkJCQlsZXQgbFJ1bGUgPSAnJzsKCQkJCQlsZXQgc1J1bGUgPSAnJzsKCQkJCQkoeCA8IHkpLmlmVHJ1ZSB7CgkJCQkJCXByZXNjYWxlLnJldmVyc2UKCQkJCQl9OwoJCQkJCSh4ID4geSkuaWYgewoJCQkJCQlsUnVsZSA6PSBbTGlzdChjZWlsaW5nKG0yIC8gbTEpLCBsKSwgc10uc3RyaW5nSm9pbjsKCQkJCQkJc1J1bGUgOj0gW0xpc3QoZmxvb3IobTIgLyBtMSksIGwpLCBzXS5zdHJpbmdKb2luCgkJCQkJfSB7CgkJCQkJCWxSdWxlIDo9IFtsLCBMaXN0KGNlaWxpbmcobTIgLyBtMSksIHMpXS5zdHJpbmdKb2luOwoJCQkJCQlzUnVsZSA6PSBbbCwgTGlzdChmbG9vcihtMiAvIG0xKSwgcyldLnN0cmluZ0pvaW4KCQkJCQl9OwoJCQkJCXByZXNjYWxlLmNoYXJhY3RlcnMuZG8geyA6c3RlcCB8CgkJCQkJCShzdGVwID0gbCkuaWYgewoJCQkJCQkJYW5zd2VyIDo9IGFuc3dlciArKyBsUnVsZQoJCQkJCQl9IHsKCQkJCQkJCShzdGVwID0gcykuaWYgewoJCQkJCQkJCWFuc3dlciA6PSBhbnN3ZXIgKysgc1J1bGUKCQkJCQkJCX0gewoJCQkJCQkJCSdtb21lbnRPZlN5bW1ldHJ5WHknLmVycm9yCgkJCQkJCQl9CgkJCQkJCX0KCQkJCQl9CgkJCQl9IHsKCQkJCQknbW9tZW50T2ZTeW1tZXRyeVh5Jy5lcnJvcgoJCQkJfQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_x, _y, _l, _s) {
    /* Statements */
    let _answer = "";
    _if_3(
      _verticalLine_2(
        _equalsSign_2(_x, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_y, 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_y, 1n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _plusSignPlusSign_2(_l, _s);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_x, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSign_2(_y, 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer = _stringJoin_1([_l, _List_2(_y, _s)]);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _ampersand_2(
                    _greaterThanSign_2(_x, 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_y, 1n);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _answer = _stringJoin_1([_List_2(_x, _l), _s]);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_1("momentOfSymmetryXy");
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _gcd_2(_x, _y);
        return _if_3(
          _exclamationMarkEqualsSign_2(_k, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _momentOfSymmetryXy_4(
              _solidusSolidus_2(_x, _k),
              _solidusSolidus_2(_y, _k),
              _l,
              _s,
            );
            return _answer = _stringJoin_1(_List_2(_k, _m));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_k, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                let _m1 = _min_2(_x, _y);
                let _m2 = _max_2(_x, _y);
                let _z = _percentSign_2(_m2, _m1);
                let _w = _hyphenMinus_2(_m1, _z);
                let _prescale = _momentOfSymmetryXy_4(_z, _w, _l, _s);
                let _lRule = "";
                let _sRule = "";
                _ifTrue_2(
                  _lessThanSign_2(_x, _y),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _reverse_1(_prescale);
                  }, []),
                );
                _if_3(
                  _greaterThanSign_2(_x, _y),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _lRule = _stringJoin_1([
                      _List_2(_ceiling_1(_solidus_2(_m2, _m1)), _l),
                      _s,
                    ]);
                    return _sRule = _stringJoin_1([
                      _List_2(_floor_1(_solidus_2(_m2, _m1)), _l),
                      _s,
                    ]);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _lRule = _stringJoin_1([
                      _l,
                      _List_2(_ceiling_1(_solidus_2(_m2, _m1)), _s),
                    ]);
                    return _sRule = _stringJoin_1([
                      _l,
                      _List_2(_floor_1(_solidus_2(_m2, _m1)), _s),
                    ]);
                  }, []),
                );
                return _do_2(
                  _characters_1(_prescale),
                  sl.annotateFunction(function (_step) {
                    /* Statements */
                    return _if_3(
                      _equalsSign_2(_step, _l),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _answer = _plusSignPlusSign_2(_answer, _lRule);
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _if_3(
                          _equalsSign_2(_step, _s),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _answer = _plusSignPlusSign_2(
                              _answer,
                              _sRule,
                            );
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _error_1("momentOfSymmetryXy");
                          }, []),
                        );
                      }, []),
                    );
                  }, ["step"]),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_1("momentOfSymmetryXy");
              }, []),
            );
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["x", "y", "l", "s"]),
]]);
_declareMethodList_3(["Fraction"], "Scale", [[
  ["momentOfSymmetry"],
  ["self"],
  "eyA6c2VsZiB8CgkJbW9tZW50T2ZTeW1tZXRyeShzZWxmLm51bWVyYXRvciwgc2VsZi5kZW5vbWluYXRvcikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _momentOfSymmetry_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Scale", [[
  ["horogramDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdWxhclBhcnRpdGlvbnNEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circularPartitionsDrawing_1(_self);
  }, ["self"]),
], [
  ["horogramDrawingTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBlcmlvZCA9IHNlbGYuYW55T25lLnN1bTsKCQkoc2VsZiArKyBbTGlzdChwZXJpb2QsIDEpXSkuaW50ZWdlclBhcnRpdGlvbnNUYWJsZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _period = _sum_1(_anyOne_1(_self));
    return _integerPartitionsTable_1(
      _plusSignPlusSign_2(_self, [_List_2(_period, 1n)]),
    );
  }, ["self"]),
], [
  ["rectangularHorogramDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWN0YW5ndWxhclBhcnRpdGlvbnNEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rectangularPartitionsDrawing_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Scale", [[
  ["degreeToKey"],
  ["scale", "operand", "stepsPerOctave"],
  "eyA6c2NhbGUgOm9wZXJhbmQgOnN0ZXBzUGVyT2N0YXZlIHwKCQlvcGVyYW5kLmF0TnVtYmVyT3JFbGVtZW50d2lzZSB7IDpmcmFjdGlvbmFsU2NhbGVEZWdyZWUgfAoJCQlsZXQgc2NhbGVEZWdyZWUgPSBmcmFjdGlvbmFsU2NhbGVEZWdyZWUucm91bmQ7CgkJCWxldCBhY2NpZGVudGFsID0gKGZyYWN0aW9uYWxTY2FsZURlZ3JlZSAtIHNjYWxlRGVncmVlKSAqIDEwOwoJCQlsZXQgYmFzZUtleSA9ICgKCQkJCXN0ZXBzUGVyT2N0YXZlCgkJCQkqIChzY2FsZURlZ3JlZS5xdW90aWVudEJ5KHNjYWxlLnNpemUsIGZsb29yLzEpKQoJCQkpICsgc2NhbGUuYXRXcmFwKHNjYWxlRGVncmVlICsgMSk7CgkJCShhY2NpZGVudGFsID0gMCkuaWYgewoJCQkJYmFzZUtleQoJCQl9IHsKCQkJCWJhc2VLZXkgKyAoYWNjaWRlbnRhbCAqIChzdGVwc1Blck9jdGF2ZSAvIDEyLjApKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_scale, _operand, _stepsPerOctave) {
    /* Statements */
    return _atNumberOrElementwise_2(
      _operand,
      sl.annotateFunction(function (_fractionalScaleDegree) {
        /* Statements */
        let _scaleDegree = _round_1(_fractionalScaleDegree);
        let _accidental = _asterisk_2(
          _hyphenMinus_2(_fractionalScaleDegree, _scaleDegree),
          10n,
        );
        let _baseKey = _plusSign_2(
          _asterisk_2(
            _stepsPerOctave,
            _quotientBy_3(_scaleDegree, _size_1(_scale), _floor_1),
          ),
          _atWrap_2(_scale, _plusSign_2(_scaleDegree, 1n)),
        );
        return _if_3(
          _equalsSign_2(_accidental, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _baseKey;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _baseKey,
              _asterisk_2(_accidental, _solidus_2(_stepsPerOctave, 12.0)),
            );
          }, []),
        );
      }, ["fractionalScaleDegree"]),
    );
  }, ["scale", "operand", "stepsPerOctave"]),
]]);
