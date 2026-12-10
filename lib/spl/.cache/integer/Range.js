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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXRlcmFsUHJpbnRTdHJpbmdVc2luZyhjb25jaXNlUHJpbnRTdHJpbmcvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _literalPrintStringUsing_2(_self, _concisePrintString_1);
  }, ["self"]),
], [
  ["elementType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydC50eXBlTmFtZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeName_1(_start_1(_self));
  }, ["self"]),
], [
  ["empty"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlSYW5nZSgxTCwgMEwsIDFMLCAwTCkKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _Range_4(1n, 0n, 1n, 0n);
  }, ["unused"]),
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCW9wZXJhbmQuaXNSYW5nZSAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYuc3RhcnQsIG9wZXJhbmQuc3RhcnQpICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYuc3RvcCwgb3BlcmFuZC5zdG9wKSAmIHsKCQkJCQlhRnVuY3Rpb24oc2VsZi5zdGVwLCBvcGVyYW5kLnN0ZXApCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isRange_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aFunction_2(_start_1(_self), _start_1(_operand)),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _aFunction_2(_stop_1(_self), _stop_1(_operand)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aFunction_2(_step_1(_self), _step_1(_operand));
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["isIntegerRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydC5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuc3RvcC5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCQlzZWxmLnN0ZXAuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_start_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isIntegerValuedNumber_1(_stop_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _isIntegerValuedNumber_1(_step_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Byb3BlciAmIHsKCQkJc2VsZi5zdGFydCA8PSBzZWxmLnN0b3AKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isProper_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_start_1(_self), _stop_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isProper"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5Lm5vdCAmIHsKCQkJc2VsZi5zdG9wIH4gc2VsZi5sYXN0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isEmpty_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _tilde_2(_stop_1(_self), _last_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["literalPrintStringUsing"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCSgKCQkJc2VsZi5zdGVwLmlzT25lICYgewoJCQkJc2VsZi5pc0VtcHR5Lm5vdAoJCQl9CgkJKS5pZiB7CgkJCSclOiUnLmZvcm1hdCgKCQkJCVsKCQkJCQlhRnVuY3Rpb24oc2VsZi5zdGFydCksCgkJCQkJYUZ1bmN0aW9uKHNlbGYuc3RvcCkKCQkJCV0KCQkJKQoJCX0gewoJCQknJTolOiUnLmZvcm1hdCgKCQkJCVsKCQkJCQlhRnVuY3Rpb24oc2VsZi5zdGFydCksCgkJCQkJYUZ1bmN0aW9uKHNlbGYuc3RvcCksCgkJCQkJYUZ1bmN0aW9uKHNlbGYuc3RlcCkKCQkJCV0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _ampersand_2(
        _isOne_1(_step_1(_self)),
        sl.annotateFunction(function () {
          /* Statements */
          return _not_1(_isEmpty_1(_self));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("%:%", [
          _aFunction_1(_start_1(_self)),
          _aFunction_1(_stop_1(_self)),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("%:%:%", [
          _aFunction_1(_start_1(_self)),
          _aFunction_1(_stop_1(_self)),
          _aFunction_1(_step_1(_self)),
        ]);
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmFuZ2UoCgkJCXNlbGYuc3RhcnQubmVnYXRlLAoJCQlzZWxmLnN0b3AubmVnYXRlLAoJCQlzZWxmLnN0ZXAubmVnYXRlLAoJCQlzZWxmLnNpemUKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Range_4(
      _negate_1(_start_1(_self)),
      _negate_1(_stop_1(_self)),
      _negate_1(_step_1(_self)),
      _size_1(_self),
    );
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1JlYWxWYWx1ZWROdW1iZXIuaWYgewoJCQlSYW5nZSgKCQkJCXNlbGYuc3RhcnQgKyBvcGVyYW5kLAoJCQkJc2VsZi5zdG9wICsgb3BlcmFuZCwKCQkJCXNlbGYuc3RlcCwKCQkJCXNlbGYuc2l6ZQoJCQkpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzZWxmLCArKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isRealValuedNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Range_4(
          _plusSign_2(_start_1(_self), _operand),
          _plusSign_2(_stop_1(_self), _operand),
          _step_1(_self),
          _size_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToCollectionAndApply_3(_operand, _self, _plusSign_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["removeFirstInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZi5lbXB0eUVycm9yKCdyZW1vdmVGaXJzdCEnKQoJCX0gewoJCQlsZXQgcmVtb3ZlZCA9IHNlbGYuc3RhcnQ7CgkJCXNlbGYuc3RhcnQgOj0gc2VsZi5zdGFydCArIHNlbGYuc3RlcDsKCQkJc2VsZi5zaXplIDo9IHNlbGYuc2l6ZSAtIDFMOwoJCQlyZW1vdmVkCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "removeFirst!");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _removed = _start_1(_self);
        _startMutateInPlace_2(
          _self,
          _plusSign_2(_start_1(_self), _step_1(_self)),
        );
        _sizeMutateInPlace_2(_self, _hyphenMinus_2(_size_1(_self), 1n));
        return _removed;
      }, []),
    );
  }, ["self"]),
], [
  ["removeLastInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZi5lbXB0eUVycm9yKCdyZW1vdmVMYXN0JykKCQl9IHsKCQkJbGV0IHJlbW92ZWQgPSBzZWxmLnN0b3A7CgkJCXNlbGYuc3RvcCA6PSBzZWxmLnN0b3AgLSBzZWxmLnN0ZXA7CgkJCXNlbGYuc2l6ZSA6PSBzZWxmLnNpemUgLSAxTDsKCQkJcmVtb3ZlZAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "removeLast");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _removed = _stop_1(_self);
        _stopMutateInPlace_2(
          _self,
          _hyphenMinus_2(_stop_1(_self), _step_1(_self)),
        );
        _sizeMutateInPlace_2(_self, _hyphenMinus_2(_size_1(_self), 1n));
        return _removed;
      }, []),
    );
  }, ["self"]),
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnJldmVyc2UhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reverseInPlace_1(_copy_1(_self));
  }, ["self"]),
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0YXJ0ID0gc2VsZi5zdGFydDsKCQlzZWxmLnN0YXJ0IDo9IHNlbGYubGFzdDsKCQlzZWxmLnN0b3AgOj0gc3RhcnQ7CgkJc2VsZi5zdGVwIDo9IDBMIC0gc2VsZi5zdGVwOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _start = _start_1(_self);
    _startMutateInPlace_2(_self, _last_1(_self));
    _stopMutateInPlace_2(_self, _start);
    _stepMutateInPlace_2(_self, _hyphenMinus_2(0n, _step_1(_self)));
    return _self;
  }, ["self"]),
], [
  ["sort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnNvcnQhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortInPlace_1(_copy_1(_self));
  }, ["self"]),
], [
  ["sortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc3RlcCA8IDBMKS5pZlRydWUgewoJCQlzZWxmLnJldmVyc2UhCgkJfTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _lessThanSign_2(_step_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _reverseInPlace_1(_self);
      }, []),
    );
    return _self;
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWxMaXN0LzEKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _nilList_1;
  }, ["unused"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1JlYWxWYWx1ZWROdW1iZXIuaWYgewoJCQlSYW5nZSgKCQkJCXNlbGYuc3RhcnQgLSBvcGVyYW5kLAoJCQkJc2VsZi5zdG9wIC0gb3BlcmFuZCwKCQkJCXNlbGYuc3RlcCwKCQkJCXNlbGYuc2l6ZQoJCQkpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzZWxmLCAtKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isRealValuedNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Range_4(
          _hyphenMinus_2(_start_1(_self), _operand),
          _hyphenMinus_2(_stop_1(_self), _operand),
          _step_1(_self),
          _size_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToCollectionAndApply_3(_operand, _self, _hyphenMinus_2);
      }, []),
    );
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["@Number"], "Range", [[
  ["Range"],
  ["start", "stop", "step", "size"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgOnNpemUgfAoJCXN0ZXAuaXNaZXJvLmlmVHJ1ZSB7CgkJCXN0YXJ0LmVycm9yKCdATnVtYmVyPj5SYW5nZTogc3RlcCBpcyB6ZXJvJykKCQl9OwoJCXN0YXJ0LmlzRmluaXRlLmlmRmFsc2UgewoJCQlzdGFydC5lcnJvcignQE51bWJlcj4+UmFuZ2U6IHN0YXJ0IGlzIG5vdCBmaW5pdGUnKQoJCX07CgkJdW5jaGVja2VkUmFuZ2Uoc3RhcnQsIHN0b3AsIHN0ZXAsIHNpemUpCgl9",
  sl.annotateFunction(function (_start, _stop, _step, _size) {
    /* Statements */
    _ifTrue_2(
      _isZero_1(_step),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_start, "@Number>>Range: step is zero");
      }, []),
    );
    _ifFalse_2(
      _isFinite_1(_start),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_start, "@Number>>Range: start is not finite");
      }, []),
    );
    return _uncheckedRange_4(_start, _stop, _step, _size);
  }, ["start", "stop", "step", "size"]),
], [
  ["Range", "to", "toBy"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuaXNTZXF1ZW5jZS5pZiB7CgkJCVJhbmdlKFtzdGFydF0sIHN0b3AsIHN0ZXApCgkJfSB7CgkJCWxldCBzaXplID0gaW5mZXJyZWRSYW5nZVNpemUoc3RhcnQsIHN0b3AsIHN0ZXApOwoJCQlSYW5nZShzdGFydCwgc3RvcCwgc3RlcCwgc2l6ZSkKCQl9Cgl9",
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _if_3(
      _isSequence_1(_stop),
      sl.annotateFunction(function () {
        /* Statements */
        return _Range_3([_start], _stop, _step);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _size = _inferredRangeSize_3(_start, _stop, _step);
        return _Range_4(_start, _stop, _step, _size);
      }, []),
    );
  }, ["start", "stop", "step"]),
], [
  ["Range", "to"],
  ["from", "to"],
  "eyA6ZnJvbSA6dG8gfAoJCVJhbmdlKGZyb20sIHRvLCAxTCkKCX0=",
  sl.annotateFunction(function (_from, _to) {
    /* Statements */
    return _Range_3(_from, _to, 1n);
  }, ["from", "to"]),
], [
  ["inferredRangeSize"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCWxldCBrID0gKHN0b3AgLSBzdGFydCkucXVvdGllbnQoc3RlcCkgKyAxTDsKCQlrLmlzRmluaXRlLmlmVHJ1ZSB7CgkJCWsgOj0gSW50ZWdlcihrKQoJCX07CgkJKHN0ZXAgPCAwTCkuaWYgewoJCQkoc3RhcnQgPCBzdG9wKS5pZiB7CgkJCQkwTAoJCQl9IHsKCQkJCWsKCQkJfQoJCX0gewoJCQkoc3RvcCA8IHN0YXJ0KS5pZiB7CgkJCQkwTAoJCQl9IHsKCQkJCWsKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    let _k = _plusSign_2(_quotient_2(_hyphenMinus_2(_stop, _start), _step), 1n);
    _ifTrue_2(
      _isFinite_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        return _k = _Integer_1(_k);
      }, []),
    );
    return _if_3(
      _lessThanSign_2(_step, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_start, _stop),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_stop, _start),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k;
          }, []),
        );
      }, []),
    );
  }, ["start", "stop", "step"]),
], [
  ["listRange"],
  ["from", "to", "by"],
  "eyA6ZnJvbSA6dG8gOmJ5IHwKCQl0by5pc1NlcXVlbmNlLmlmIHsKCQkJbGlzdFJhbmdlKFtmcm9tXSwgdG8sIGJ5KQoJCX0gewoJCQlMaXN0KAoJCQkJbm9uRW1wdHlSYW5nZShmcm9tLCB0bywgYnkpCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_from, _to, _by) {
    /* Statements */
    return _if_3(
      _isSequence_1(_to),
      sl.annotateFunction(function () {
        /* Statements */
        return _listRange_3([_from], _to, _by);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _List_1(_nonEmptyRange_3(_from, _to, _by));
      }, []),
    );
  }, ["from", "to", "by"]),
], [
  ["listRange"],
  ["from", "to"],
  "eyA6ZnJvbSA6dG8gfAoJCWxldCBieSA9IDFMOwoJCWxpc3RSYW5nZShmcm9tLCB0bywgYnkpCgl9",
  sl.annotateFunction(function (_from, _to) {
    /* Statements */
    let _by = 1n;
    return _listRange_3(_from, _to, _by);
  }, ["from", "to"]),
], [
  ["listThenTo"],
  ["from", "then", "to"],
  "eyA6ZnJvbSA6dGhlbiA6dG8gfAoJCWxpc3RSYW5nZShmcm9tLCB0bywgdGhlbiAtIGZyb20pCgl9",
  sl.annotateFunction(function (_from, _then, _to) {
    /* Statements */
    return _listRange_3(_from, _to, _hyphenMinus_2(_then, _from));
  }, ["from", "then", "to"]),
], [
  ["nonEmptyRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuaXNTZXF1ZW5jZS5pZiB7CgkJCW5vbkVtcHR5UmFuZ2UoW3N0YXJ0XSwgc3RvcCwgc3RlcCkKCQl9IHsKCQkJbGV0IHIgPSBSYW5nZShzdGFydCwgc3RvcCwgc3RlcCk7CgkJCXIuaXNFbXB0eS5pZlRydWUgewoJCQkJci5lcnJvcignbm9uRW1wdHlSYW5nZTogaW52YWxpZCAoZW1wdHkpIHJhbmdlJykKCQkJfTsKCQkJcgoJCX0KCX0=",
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _if_3(
      _isSequence_1(_stop),
      sl.annotateFunction(function () {
        /* Statements */
        return _nonEmptyRange_3([_start], _stop, _step);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _Range_3(_start, _stop, _step);
        _ifTrue_2(
          _isEmpty_1(_r),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_r, "nonEmptyRange: invalid (empty) range");
          }, []),
        );
        return _r;
      }, []),
    );
  }, ["start", "stop", "step"]),
], [
  ["nonEmptyThenTo"],
  ["start", "then", "stop"],
  "eyA6c3RhcnQgOnRoZW4gOnN0b3AgfAoJCW5vbkVtcHR5UmFuZ2Uoc3RhcnQsIHN0b3AsIHRoZW4gLSBzdGFydCkKCX0=",
  sl.annotateFunction(function (_start, _then, _stop) {
    /* Statements */
    return _nonEmptyRange_3(_start, _stop, _hyphenMinus_2(_then, _start));
  }, ["start", "then", "stop"]),
], [
  ["thenTo"],
  ["from", "then", "to"],
  "eyA6ZnJvbSA6dGhlbiA6dG8gfAoJCVJhbmdlKGZyb20sIHRvLCB0aGVuIC0gZnJvbSkKCX0=",
  sl.annotateFunction(function (_from, _then, _to) {
    /* Statements */
    return _Range_3(_from, _to, _hyphenMinus_2(_then, _from));
  }, ["from", "then", "to"]),
], [
  ["upOrDownTo"],
  ["self", "stop"],
  "eyA6c2VsZiA6c3RvcCB8CgkJUmFuZ2UoCgkJCXNlbGYsCgkJCXN0b3AsCgkJCShzZWxmIDw9IHN0b3ApLmlmIHsKCQkJCTFMCgkJCX0gewoJCQkJLTFMCgkJCX0KCQkpCgl9",
  sl.annotateFunction(function (_self, _stop) {
    /* Statements */
    return _Range_3(
      _self,
      _stop,
      _if_3(
        _lessThanSignEqualsSign_2(_self, _stop),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return -1n;
        }, []),
      ),
    );
  }, ["self", "stop"]),
]]);
_declareMethodList_3(["List", "Range"], "Range", [[
  ["Range", "to"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzdGFydCkgeyA6aSA6aiB8CgkJCVJhbmdlKGksIGosIHN0ZXApCgkJfQoJfQ==",
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _adaptToCollectionAndApply_3(
      _stop,
      _start,
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _Range_3(_i, _j, _step);
      }, ["i", "j"]),
    );
  }, ["start", "stop", "step"]),
], [
  ["Range", "to"],
  ["start", "stop"],
  "eyA6c3RhcnQgOnN0b3AgfAoJCVJhbmdlKHN0YXJ0LCBzdG9wLCAxTCkKCX0=",
  sl.annotateFunction(function (_start, _stop) {
    /* Statements */
    return _Range_3(_start, _stop, 1n);
  }, ["start", "stop"]),
], [
  ["listRange"],
  ["from", "to", "by"],
  "eyA6ZnJvbSA6dG8gOmJ5IHwKCQl0by5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KGZyb20pIHsgOmkgOmogfAoJCQlsaXN0UmFuZ2UoaSwgaiwgYnkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_from, _to, _by) {
    /* Statements */
    return _adaptToCollectionAndApply_3(
      _to,
      _from,
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _listRange_3(_i, _j, _by);
      }, ["i", "j"]),
    );
  }, ["from", "to", "by"]),
], [
  ["listRange"],
  ["from", "to"],
  "eyA6ZnJvbSA6dG8gfAoJCWxldCBieSA9IDFMOwoJCWxpc3RSYW5nZShmcm9tLCB0bywgYnkpCgl9",
  sl.annotateFunction(function (_from, _to) {
    /* Statements */
    let _by = 1n;
    return _listRange_3(_from, _to, _by);
  }, ["from", "to"]),
], [
  ["listThenTo"],
  ["from", "then", "to"],
  "eyA6ZnJvbSA6dGhlbiA6dG8gfAoJCWxpc3RSYW5nZShmcm9tLCB0bywgdGhlbiAtIGZyb20pCgl9",
  sl.annotateFunction(function (_from, _then, _to) {
    /* Statements */
    return _listRange_3(_from, _to, _hyphenMinus_2(_then, _from));
  }, ["from", "then", "to"]),
], [
  ["nonEmptyRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzdGFydCkgeyA6aSA6aiB8CgkJCW5vbkVtcHR5UmFuZ2UoaSwgaiwgc3RlcCkKCQl9Cgl9",
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _adaptToCollectionAndApply_3(
      _stop,
      _start,
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _nonEmptyRange_3(_i, _j, _step);
      }, ["i", "j"]),
    );
  }, ["start", "stop", "step"]),
], [
  ["nonEmptyRange"],
  ["start", "stop"],
  "eyA6c3RhcnQgOnN0b3AgfAoJCW5vbkVtcHR5UmFuZ2Uoc3RhcnQsIHN0b3AsIDFMKQoJfQ==",
  sl.annotateFunction(function (_start, _stop) {
    /* Statements */
    return _nonEmptyRange_3(_start, _stop, 1n);
  }, ["start", "stop"]),
], [
  ["upOrDownTo"],
  ["start", "stop"],
  "eyA6c3RhcnQgOnN0b3AgfAoJCXN0b3AuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzdGFydCwgdXBPckRvd25Uby8yKQoJfQ==",
  sl.annotateFunction(function (_start, _stop) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_stop, _start, _upOrDownTo_2);
  }, ["start", "stop"]),
]]);
_declareMethodList_3(["@Number"], "Range", [[
  ["FiniteRange"],
  ["start", "stop", "step", "size"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgOnNpemUgfAoJCSgKCQkJc3RhcnQuaXNGaW5pdGUgJiB7CgkJCQlzdG9wLmlzRmluaXRlICYgewoJCQkJCXN0ZXAuaXNaZXJvLm5vdCAmIHsKCQkJCQkJc2l6ZS5pc0Zpbml0ZQoJCQkJCX0gJiB7CgkJCQkJCWxldCBjYWxjdWxhdGVkU3RvcCA9IHN0YXJ0ICsgKHN0ZXAgKiAoc2l6ZSAtIDFMKSk7CgkJCQkJCWNhbGN1bGF0ZWRTdG9wLmlzVmVyeUNsb3NlKHN0b3ApCgkJCQkJfQoJCQkJfQoJCQl9CgkJKS5pZiB7CgkJCVJhbmdlKHN0YXJ0LCBzdG9wLCBzdGVwLCBzaXplKQoJCX0gewoJCQlzdGFydC5lcnJvcignRmluaXRlUmFuZ2UnKQoJCX0KCX0=",
  sl.annotateFunction(function (_start, _stop, _step, _size) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isFinite_1(_start),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _isFinite_1(_stop),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _ampersand_2(
                  _not_1(_isZero_1(_step)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _isFinite_1(_size);
                  }, []),
                ),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _calculatedStop = _plusSign_2(
                    _start,
                    _asterisk_2(_step, _hyphenMinus_2(_size, 1n)),
                  );
                  return _isVeryClose_2(_calculatedStop, _stop);
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _Range_4(_start, _stop, _step, _size);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_start, "FiniteRange");
      }, []),
    );
  }, ["start", "stop", "step", "size"]),
]]);
