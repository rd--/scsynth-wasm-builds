_declareType_6(
  "Range",
  false,
  "Range",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@Collection",
    "@At",
    "@Indices",
    "@Sequence",
    "@ArithmeticProgression",
  ],
  ["start", "stop", "step", "size"],
  "@Number",
);
_declareMethodList_3(["Range"], "Range", [[
  ["Range", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXRlcmFsUHJpbnRTdHJpbmdVc2luZyhjb25jaXNlUHJpbnRTdHJpbmcvMSkKCX0=",
  function (_self) {
    return _literalPrintStringUsing_2(_self, _concisePrintString_1);
  },
], [
  ["elementType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydC50eXBlTmFtZQoJfQ==",
  function (_self) {
    return _typeName_1(_start_1(_self));
  },
], [
  ["empty"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlSYW5nZSgxTCwgMEwsIDFMLCAwTCkKCX0=",
  function (_unused) {
    return _Range_4(1n, 0n, 1n, 0n);
  },
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCW9wZXJhbmQuaXNSYW5nZSAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYuc3RhcnQsIG9wZXJhbmQuc3RhcnQpICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYuc3RvcCwgb3BlcmFuZC5zdG9wKSAmIHsKCQkJCQlhRnVuY3Rpb24oc2VsZi5zdGVwLCBvcGVyYW5kLnN0ZXApCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _ampersand_2(_isRange_1(_operand), function () {
      return _ampersand_2(
        _aFunction_2(_start_1(_self), _start_1(_operand)),
        function () {
          return _ampersand_2(
            _aFunction_2(_stop_1(_self), _stop_1(_operand)),
            function () {
              return _aFunction_2(_step_1(_self), _step_1(_operand));
            },
          );
        },
      );
    });
  },
], [
  ["isIntegerRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydC5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuc3RvcC5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCQlzZWxmLnN0ZXAuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isIntegerValuedNumber_1(_start_1(_self)), function () {
      return _ampersand_2(
        _isIntegerValuedNumber_1(_stop_1(_self)),
        function () {
          return _isIntegerValuedNumber_1(_step_1(_self));
        },
      );
    });
  },
], [
  ["isNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Byb3BlciAmIHsKCQkJc2VsZi5zdGFydCA8PSBzZWxmLnN0b3AKCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isProper_1(_self), function () {
      return _lessThanSignEqualsSign_2(_start_1(_self), _stop_1(_self));
    });
  },
], [
  ["isProper"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5Lm5vdCAmIHsKCQkJc2VsZi5zdG9wIH4gc2VsZi5sYXN0CgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(_not_1(_isEmpty_1(_self)), function () {
      return _tilde_2(_stop_1(_self), _last_1(_self));
    });
  },
], [
  ["literalPrintStringUsing"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCSgKCQkJc2VsZi5zdGVwLmlzT25lICYgewoJCQkJc2VsZi5pc0VtcHR5Lm5vdAoJCQl9CgkJKS5pZiB7CgkJCSclOiUnLmZvcm1hdCgKCQkJCVsKCQkJCQlhRnVuY3Rpb24oc2VsZi5zdGFydCksCgkJCQkJYUZ1bmN0aW9uKHNlbGYuc3RvcCkKCQkJCV0KCQkJKQoJCX0gewoJCQknJTolOiUnLmZvcm1hdCgKCQkJCVsKCQkJCQlhRnVuY3Rpb24oc2VsZi5zdGFydCksCgkJCQkJYUZ1bmN0aW9uKHNlbGYuc3RvcCksCgkJCQkJYUZ1bmN0aW9uKHNlbGYuc3RlcCkKCQkJCV0KCQkJKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _if_3(
      _ampersand_2(_isOne_1(_step_1(_self)), function () {
        return _not_1(_isEmpty_1(_self));
      }),
      function () {
        return _format_2("%:%", [
          _aFunction_1(_start_1(_self)),
          _aFunction_1(_stop_1(_self)),
        ]);
      },
      function () {
        return _format_2("%:%:%", [
          _aFunction_1(_start_1(_self)),
          _aFunction_1(_stop_1(_self)),
          _aFunction_1(_step_1(_self)),
        ]);
      },
    );
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmFuZ2UoCgkJCXNlbGYuc3RhcnQubmVnYXRlLAoJCQlzZWxmLnN0b3AubmVnYXRlLAoJCQlzZWxmLnN0ZXAubmVnYXRlLAoJCQlzZWxmLnNpemUKCQkpCgl9",
  function (_self) {
    return _Range_4(
      _negate_1(_start_1(_self)),
      _negate_1(_stop_1(_self)),
      _negate_1(_step_1(_self)),
      _size_1(_self),
    );
  },
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1JlYWxWYWx1ZWROdW1iZXIuaWYgewoJCQlSYW5nZSgKCQkJCXNlbGYuc3RhcnQgKyBvcGVyYW5kLAoJCQkJc2VsZi5zdG9wICsgb3BlcmFuZCwKCQkJCXNlbGYuc3RlcCwKCQkJCXNlbGYuc2l6ZQoJCQkpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzZWxmLCArKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isRealValuedNumber_1(_operand), function () {
      return _Range_4(
        _plusSign_2(_start_1(_self), _operand),
        _plusSign_2(_stop_1(_self), _operand),
        _step_1(_self),
        _size_1(_self),
      );
    }, function () {
      return _adaptToCollectionAndApply_3(_operand, _self, _plusSign_2);
    });
  },
], [
  ["removeFirstInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZi5lbXB0eUVycm9yKCdyZW1vdmVGaXJzdCEnKQoJCX0gewoJCQlsZXQgcmVtb3ZlZCA9IHNlbGYuc3RhcnQ7CgkJCXNlbGYuc3RhcnQgOj0gc2VsZi5zdGFydCArIHNlbGYuc3RlcDsKCQkJc2VsZi5zaXplIDo9IHNlbGYuc2l6ZSAtIDFMOwoJCQlyZW1vdmVkCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return _emptyError_2(_self, "removeFirst!");
    }, function () {
      let _removed = _start_1(_self);
      _startMutateInPlace_2(
        _self,
        _plusSign_2(_start_1(_self), _step_1(_self)),
      );
      _sizeMutateInPlace_2(_self, _hyphenMinus_2(_size_1(_self), 1n));
      return _removed;
    });
  },
], [
  ["removeLastInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZi5lbXB0eUVycm9yKCdyZW1vdmVMYXN0JykKCQl9IHsKCQkJbGV0IHJlbW92ZWQgPSBzZWxmLnN0b3A7CgkJCXNlbGYuc3RvcCA6PSBzZWxmLnN0b3AgLSBzZWxmLnN0ZXA7CgkJCXNlbGYuc2l6ZSA6PSBzZWxmLnNpemUgLSAxTDsKCQkJcmVtb3ZlZAoJCX0KCX0=",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return _emptyError_2(_self, "removeLast");
    }, function () {
      let _removed = _stop_1(_self);
      _stopMutateInPlace_2(
        _self,
        _hyphenMinus_2(_stop_1(_self), _step_1(_self)),
      );
      _sizeMutateInPlace_2(_self, _hyphenMinus_2(_size_1(_self), 1n));
      return _removed;
    });
  },
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnJldmVyc2UhCgl9",
  function (_self) {
    return _reverseInPlace_1(_copy_1(_self));
  },
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0YXJ0ID0gc2VsZi5zdGFydDsKCQlzZWxmLnN0YXJ0IDo9IHNlbGYubGFzdDsKCQlzZWxmLnN0b3AgOj0gc3RhcnQ7CgkJc2VsZi5zdGVwIDo9IDBMIC0gc2VsZi5zdGVwOwoJCXNlbGYKCX0=",
  function (_self) {
    let _start = _start_1(_self);
    _startMutateInPlace_2(_self, _last_1(_self));
    _stopMutateInPlace_2(_self, _start);
    _stepMutateInPlace_2(_self, _hyphenMinus_2(0n, _step_1(_self)));
    return _self;
  },
], [
  ["sort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnNvcnQhCgl9",
  function (_self) {
    return _sortInPlace_1(_copy_1(_self));
  },
], [
  ["sortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc3RlcCA8IDBMKS5pZlRydWUgewoJCQlzZWxmLnJldmVyc2UhCgkJfTsKCQlzZWxmCgl9",
  function (_self) {
    _ifTrue_2(_lessThanSign_2(_step_1(_self), 0n), function () {
      return _reverseInPlace_1(_self);
    });
    return _self;
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWxMaXN0LzEKCX0=",
  function (_unused) {
    return _nilList_1;
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1JlYWxWYWx1ZWROdW1iZXIuaWYgewoJCQlSYW5nZSgKCQkJCXNlbGYuc3RhcnQgLSBvcGVyYW5kLAoJCQkJc2VsZi5zdG9wIC0gb3BlcmFuZCwKCQkJCXNlbGYuc3RlcCwKCQkJCXNlbGYuc2l6ZQoJCQkpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzZWxmLCAtKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isRealValuedNumber_1(_operand), function () {
      return _Range_4(
        _hyphenMinus_2(_start_1(_self), _operand),
        _hyphenMinus_2(_stop_1(_self), _operand),
        _step_1(_self),
        _size_1(_self),
      );
    }, function () {
      return _adaptToCollectionAndApply_3(_operand, _self, _hyphenMinus_2);
    });
  },
]]);
_declareMethodList_3(["@Number"], "Range", [[
  ["Range"],
  ["start", "stop", "step", "size"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgOnNpemUgfAoJCXN0ZXAuaXNaZXJvLmlmVHJ1ZSB7CgkJCXN0YXJ0LmVycm9yKCdATnVtYmVyPj5SYW5nZTogc3RlcCBpcyB6ZXJvJykKCQl9OwoJCXN0YXJ0LmlzRmluaXRlLmlmRmFsc2UgewoJCQlzdGFydC5lcnJvcignQE51bWJlcj4+UmFuZ2U6IHN0YXJ0IGlzIG5vdCBmaW5pdGUnKQoJCX07CgkJdW5jaGVja2VkUmFuZ2Uoc3RhcnQsIHN0b3AsIHN0ZXAsIHNpemUpCgl9",
  function (_start, _stop, _step, _size) {
    _ifTrue_2(_isZero_1(_step), function () {
      return _error_2(_start, "@Number>>Range: step is zero");
    });
    _ifFalse_2(_isFinite_1(_start), function () {
      return _error_2(_start, "@Number>>Range: start is not finite");
    });
    return _uncheckedRange_4(_start, _stop, _step, _size);
  },
], [
  ["Range", "to", "toBy"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuaXNTZXF1ZW5jZS5pZiB7CgkJCVJhbmdlKFtzdGFydF0sIHN0b3AsIHN0ZXApCgkJfSB7CgkJCWxldCBzaXplID0gaW5mZXJyZWRSYW5nZVNpemUoc3RhcnQsIHN0b3AsIHN0ZXApOwoJCQlSYW5nZShzdGFydCwgc3RvcCwgc3RlcCwgc2l6ZSkKCQl9Cgl9",
  function (_start, _stop, _step) {
    return _if_3(_isSequence_1(_stop), function () {
      return _Range_3([_start], _stop, _step);
    }, function () {
      let _size = _inferredRangeSize_3(_start, _stop, _step);
      return _Range_4(_start, _stop, _step, _size);
    });
  },
], [
  ["Range", "to"],
  ["from", "to"],
  "eyA6ZnJvbSA6dG8gfAoJCVJhbmdlKGZyb20sIHRvLCAxTCkKCX0=",
  function (_from, _to) {
    return _Range_3(_from, _to, 1n);
  },
], [
  ["inferredRangeSize"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCWxldCBrID0gKHN0b3AgLSBzdGFydCkucXVvdGllbnQoc3RlcCkgKyAxTDsKCQlrLmlzRmluaXRlLmlmVHJ1ZSB7CgkJCWsgOj0gSW50ZWdlcihrKQoJCX07CgkJKHN0ZXAgPCAwTCkuaWYgewoJCQkoc3RhcnQgPCBzdG9wKS5pZiB7CgkJCQkwTAoJCQl9IHsKCQkJCWsKCQkJfQoJCX0gewoJCQkoc3RvcCA8IHN0YXJ0KS5pZiB7CgkJCQkwTAoJCQl9IHsKCQkJCWsKCQkJfQoJCX0KCX0=",
  function (_start, _stop, _step) {
    let _k = _plusSign_2(_quotient_2(_hyphenMinus_2(_stop, _start), _step), 1n);
    _ifTrue_2(_isFinite_1(_k), function () {
      return _k = _Integer_1(_k);
    });
    return _if_3(_lessThanSign_2(_step, 0n), function () {
      return _if_3(_lessThanSign_2(_start, _stop), function () {
        return 0n;
      }, function () {
        return _k;
      });
    }, function () {
      return _if_3(_lessThanSign_2(_stop, _start), function () {
        return 0n;
      }, function () {
        return _k;
      });
    });
  },
], [
  ["listRange"],
  ["from", "to", "by"],
  "eyA6ZnJvbSA6dG8gOmJ5IHwKCQl0by5pc1NlcXVlbmNlLmlmIHsKCQkJbGlzdFJhbmdlKFtmcm9tXSwgdG8sIGJ5KQoJCX0gewoJCQlMaXN0KAoJCQkJbm9uRW1wdHlSYW5nZShmcm9tLCB0bywgYnkpCgkJCSkKCQl9Cgl9",
  function (_from, _to, _by) {
    return _if_3(_isSequence_1(_to), function () {
      return _listRange_3([_from], _to, _by);
    }, function () {
      return _List_1(_nonEmptyRange_3(_from, _to, _by));
    });
  },
], [
  ["listRange"],
  ["from", "to"],
  "eyA6ZnJvbSA6dG8gfAoJCWxldCBieSA9IDFMOwoJCWxpc3RSYW5nZShmcm9tLCB0bywgYnkpCgl9",
  function (_from, _to) {
    let _by = 1n;
    return _listRange_3(_from, _to, _by);
  },
], [
  ["listThenTo"],
  ["from", "then", "to"],
  "eyA6ZnJvbSA6dGhlbiA6dG8gfAoJCWxpc3RSYW5nZShmcm9tLCB0bywgdGhlbiAtIGZyb20pCgl9",
  function (_from, _then, _to) {
    return _listRange_3(_from, _to, _hyphenMinus_2(_then, _from));
  },
], [
  ["nonEmptyRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuaXNTZXF1ZW5jZS5pZiB7CgkJCW5vbkVtcHR5UmFuZ2UoW3N0YXJ0XSwgc3RvcCwgc3RlcCkKCQl9IHsKCQkJbGV0IHIgPSBSYW5nZShzdGFydCwgc3RvcCwgc3RlcCk7CgkJCXIuaXNFbXB0eS5pZlRydWUgewoJCQkJci5lcnJvcignbm9uRW1wdHlSYW5nZTogaW52YWxpZCAoZW1wdHkpIHJhbmdlJykKCQkJfTsKCQkJcgoJCX0KCX0=",
  function (_start, _stop, _step) {
    return _if_3(_isSequence_1(_stop), function () {
      return _nonEmptyRange_3([_start], _stop, _step);
    }, function () {
      let _r = _Range_3(_start, _stop, _step);
      _ifTrue_2(_isEmpty_1(_r), function () {
        return _error_2(_r, "nonEmptyRange: invalid (empty) range");
      });
      return _r;
    });
  },
], [
  ["nonEmptyThenTo"],
  ["start", "then", "stop"],
  "eyA6c3RhcnQgOnRoZW4gOnN0b3AgfAoJCW5vbkVtcHR5UmFuZ2Uoc3RhcnQsIHN0b3AsIHRoZW4gLSBzdGFydCkKCX0=",
  function (_start, _then, _stop) {
    return _nonEmptyRange_3(_start, _stop, _hyphenMinus_2(_then, _start));
  },
], [
  ["thenTo"],
  ["from", "then", "to"],
  "eyA6ZnJvbSA6dGhlbiA6dG8gfAoJCVJhbmdlKGZyb20sIHRvLCB0aGVuIC0gZnJvbSkKCX0=",
  function (_from, _then, _to) {
    return _Range_3(_from, _to, _hyphenMinus_2(_then, _from));
  },
], [
  ["upOrDownTo"],
  ["self", "stop"],
  "eyA6c2VsZiA6c3RvcCB8CgkJUmFuZ2UoCgkJCXNlbGYsCgkJCXN0b3AsCgkJCShzZWxmIDw9IHN0b3ApLmlmIHsKCQkJCTFMCgkJCX0gewoJCQkJLTFMCgkJCX0KCQkpCgl9",
  function (_self, _stop) {
    return _Range_3(
      _self,
      _stop,
      _if_3(_lessThanSignEqualsSign_2(_self, _stop), function () {
        return 1n;
      }, function () {
        return -1n;
      }),
    );
  },
]]);
_declareMethodList_3(["List", "Range"], "Range", [[
  ["Range", "to"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzdGFydCkgeyA6aSA6aiB8CgkJCVJhbmdlKGksIGosIHN0ZXApCgkJfQoJfQ==",
  function (_start, _stop, _step) {
    return _adaptToCollectionAndApply_3(_stop, _start, function (_i, _j) {
      return _Range_3(_i, _j, _step);
    });
  },
], [
  ["Range", "to"],
  ["start", "stop"],
  "eyA6c3RhcnQgOnN0b3AgfAoJCVJhbmdlKHN0YXJ0LCBzdG9wLCAxTCkKCX0=",
  function (_start, _stop) {
    return _Range_3(_start, _stop, 1n);
  },
], [
  ["listRange"],
  ["from", "to", "by"],
  "eyA6ZnJvbSA6dG8gOmJ5IHwKCQl0by5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KGZyb20pIHsgOmkgOmogfAoJCQlsaXN0UmFuZ2UoaSwgaiwgYnkpCgkJfQoJfQ==",
  function (_from, _to, _by) {
    return _adaptToCollectionAndApply_3(_to, _from, function (_i, _j) {
      return _listRange_3(_i, _j, _by);
    });
  },
], [
  ["listRange"],
  ["from", "to"],
  "eyA6ZnJvbSA6dG8gfAoJCWxldCBieSA9IDFMOwoJCWxpc3RSYW5nZShmcm9tLCB0bywgYnkpCgl9",
  function (_from, _to) {
    let _by = 1n;
    return _listRange_3(_from, _to, _by);
  },
], [
  ["listThenTo"],
  ["from", "then", "to"],
  "eyA6ZnJvbSA6dGhlbiA6dG8gfAoJCWxpc3RSYW5nZShmcm9tLCB0bywgdGhlbiAtIGZyb20pCgl9",
  function (_from, _then, _to) {
    return _listRange_3(_from, _to, _hyphenMinus_2(_then, _from));
  },
], [
  ["nonEmptyRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzdGFydCkgeyA6aSA6aiB8CgkJCW5vbkVtcHR5UmFuZ2UoaSwgaiwgc3RlcCkKCQl9Cgl9",
  function (_start, _stop, _step) {
    return _adaptToCollectionAndApply_3(_stop, _start, function (_i, _j) {
      return _nonEmptyRange_3(_i, _j, _step);
    });
  },
], [
  ["nonEmptyRange"],
  ["start", "stop"],
  "eyA6c3RhcnQgOnN0b3AgfAoJCW5vbkVtcHR5UmFuZ2Uoc3RhcnQsIHN0b3AsIDFMKQoJfQ==",
  function (_start, _stop) {
    return _nonEmptyRange_3(_start, _stop, 1n);
  },
], [
  ["upOrDownTo"],
  ["start", "stop"],
  "eyA6c3RhcnQgOnN0b3AgfAoJCXN0b3AuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzdGFydCwgdXBPckRvd25Uby8yKQoJfQ==",
  function (_start, _stop) {
    return _adaptToCollectionAndApply_3(_stop, _start, _upOrDownTo_2);
  },
]]);
_declareMethodList_3(["@Number"], "Range", [[
  ["FiniteRange"],
  ["start", "stop", "step", "size"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgOnNpemUgfAoJCSgKCQkJc3RhcnQuaXNGaW5pdGUgJiB7CgkJCQlzdG9wLmlzRmluaXRlICYgewoJCQkJCXN0ZXAuaXNaZXJvLm5vdCAmIHsKCQkJCQkJc2l6ZS5pc0Zpbml0ZQoJCQkJCX0gJiB7CgkJCQkJCWxldCBjYWxjdWxhdGVkU3RvcCA9IHN0YXJ0ICsgKHN0ZXAgKiAoc2l6ZSAtIDFMKSk7CgkJCQkJCWNhbGN1bGF0ZWRTdG9wLmlzVmVyeUNsb3NlKHN0b3ApCgkJCQkJfQoJCQkJfQoJCQl9CgkJKS5pZiB7CgkJCVJhbmdlKHN0YXJ0LCBzdG9wLCBzdGVwLCBzaXplKQoJCX0gewoJCQlzdGFydC5lcnJvcignRmluaXRlUmFuZ2UnKQoJCX0KCX0=",
  function (_start, _stop, _step, _size) {
    return _if_3(
      _ampersand_2(_isFinite_1(_start), function () {
        return _ampersand_2(_isFinite_1(_stop), function () {
          return _ampersand_2(
            _ampersand_2(_not_1(_isZero_1(_step)), function () {
              return _isFinite_1(_size);
            }),
            function () {
              let _calculatedStop = _plusSign_2(
                _start,
                _asterisk_2(_step, _hyphenMinus_2(_size, 1n)),
              );
              return _isVeryClose_2(_calculatedStop, _stop);
            },
          );
        });
      }),
      function () {
        return _Range_4(_start, _stop, _step, _size);
      },
      function () {
        return _error_2(_start, "FiniteRange");
      },
    );
  },
]]);
