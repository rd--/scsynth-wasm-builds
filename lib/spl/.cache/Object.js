_declareTrait_2("@Object", "Object");
_declareMethodList_3(["@Object"], "Object", [[
  ["abbreviatedPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlTmFtZS53aXRoSW5kZWZpbml0ZUFydGljbGUKCX0=",
  function (_self) {
    return _withIndefiniteArticle_1(_typeName_1(_self));
  },
], [
  ["assert"],
  ["self", "aString", "aFunction/0"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzAgfAoJCWFGdW5jdGlvbigpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdBc3NlcnRpb24gZmFpbGVkJywgW2FTdHJpbmddKQoJCX0KCX0=",
  function (_self, _aString, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aString, _aFunction_0",
    );

    return _if_3(_aFunction_0(), function () {
      return _self;
    }, function () {
      return _error_3(_self, "Assertion failed", [_aString]);
    });
  },
], [
  ["assert"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuYXNzZXJ0KCcqdW5rbm93biBjb250ZXh0KicsIGFGdW5jdGlvbi8wKQoJfQ==",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _assert_3(_self, "*unknown context*", _aFunction_0);
  },
], [
  ["caseOf"],
  ["self", "aCollection", "otherwise/0"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOm90aGVyd2lzZS8wIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJYUNvbGxlY3Rpb24uYXNzb2NpYXRpb25zRG8geyA6ZWFjaCB8CgkJCQkoZWFjaC5rZXkgPSBzZWxmKS5pZlRydWUgewoJCQkJCWxldCBmLzAgPSBlYWNoLnZhbHVlOwoJCQkJCWYoKS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJb3RoZXJ3aXNlKCkKCQl9Cgl9",
  function (_self, _aCollection, _otherwise_0) {
    sl.splArityCheck(
      _otherwise_0,
      0,
      "Function definition: _self, _aCollection, _otherwise_0",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _associationsDo_2(_aCollection, function (_each) {
        return _ifTrue_2(_equalsSign_2(_key_1(_each), _self), function () {
          let _f_0 = _value_1(_each);
          sl.splArityCheck(
            _f_0,
            0,
            "Initializer: _f_0",
          );
          return _return_1(_f_0());
        });
      });
      return _otherwise_0();
    });
  },
], [
  ["caseOf"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuY2FzZU9mKGFDb2xsZWN0aW9uKSB7CgkJCXNlbGYuY2FzZU9mRXJyb3IKCQl9Cgl9",
  function (_self, _aCollection) {
    return _caseOf_3(_self, _aCollection, function () {
      return _caseOfError_1(_self);
    });
  },
], [
  ["caseOfError"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignQE9iamVjdD4+Y2FzZU9mRXJyb3I6IGNhc2Ugbm90IGZvdW5kIGFuZCBubyBvdGhlcndpc2UgY2xhdXNlJykKCX0=",
  function (_self) {
    return _error_2(
      _self,
      "@Object>>caseOfError: case not found and no otherwise clause",
    );
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmludFN0cmluZwoJfQ==",
  function (_self) {
    return _printString_1(_self);
  },
], [
  ["constant"],
  ["self", "argumentCount"],
  "eyA6c2VsZiA6YXJndW1lbnRDb3VudCB8CgkJYXJndW1lbnRDb3VudC5jYXNlT2YoCgkJCVsKCQkJCTAgLT4gewoJCQkJCXsKCQkJCQkJc2VsZgoJCQkJCX0KCQkJCX0sCgkJCQkxIC0+IHsKCQkJCQl7IDp1bnVzZWRPYmplY3QgfAoJCQkJCQlzZWxmCgkJCQkJfQoJCQkJfSwKCQkJCTIgLT4gewoJCQkJCXsgOnVudXNlZEZpcnN0QXJndW1lbnQgOnVudXNlZFNlY29uZEFyZ3VtZW50IHwKCQkJCQkJc2VsZgoJCQkJCX0KCQkJCX0KCQkJXQoJCSkKCX0=",
  function (_self, _argumentCount) {
    return _caseOf_2(_argumentCount, [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return function () {
          return _self;
        };
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return function (_unusedObject) {
          return _self;
        };
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return function (_unusedFirstArgument, _unusedSecondArgument) {
          return _self;
        };
      }),
    ]);
  },
], [
  ["constant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb25zdGFudCgxKQoJfQ==",
  function (_self) {
    return _constant_2(_self, 1n);
  },
], [
  ["debugString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogQE9iamVjdCAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS50b1N0cmluZygpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.toString();
  },
], [
  ["displayString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb25jaXNlUHJpbnRTdHJpbmcKCX0=",
  function (_self) {
    return _concisePrintString_1(_self);
  },
], [
  ["error"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJc2VsZi5lcnJvclZhbHVlKG1lc3NhZ2UsIHBhcmFtZXRlcnMpLnNpZ25hbAoJfQ==",
  function (_self, _message, _parameters) {
    return _signal_1(_errorValue_3(_self, _message, _parameters));
  },
], [
  ["error"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5lcnJvcihtZXNzYWdlLCBbXSkKCX0=",
  function (_self, _message) {
    return _error_3(_self, _message, []);
  },
], [
  ["errorMessage"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJJyU6ICU6ICU6ICglKScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnR5cGVOYW1lLAoJCQkJbWVzc2FnZSwKCQkJCXBhcmFtZXRlcnMucHJpbnRTdHJpbmcsCgkJCQlzZWxmLnByaW50U3RyaW5nTGltaXRlZFRvKDE2KQoJCQldCgkJKQoJfQ==",
  function (_self, _message, _parameters) {
    return _format_2("%: %: %: (%)", [
      _typeName_1(_self),
      _message,
      _printString_1(_parameters),
      _printStringLimitedTo_2(_self, 16n),
    ]);
  },
], [
  ["errorValue"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJbGV0IGRlc2NyaXB0aW9uID0gc2VsZi5lcnJvck1lc3NhZ2UobWVzc2FnZSwgcGFyYW1ldGVycyk7CgkJRXJyb3IoZGVzY3JpcHRpb24pCgl9",
  function (_self, _message, _parameters) {
    let _description = _errorMessage_3(_self, _message, _parameters);
    return _Error_1(_description);
  },
], [["identity"], ["self"], "eyA6c2VsZiB8CgkJc2VsZgoJfQ==", function (_self) {
  return _self;
}], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["inspectAsList"],
  ["self", "maxIndices"],
  "eyA6c2VsZiA6bWF4SW5kaWNlcyB8CgkJWwoJCQlbJ1R5cGUnIC0+IHNlbGYudHlwZURlZmluaXRpb25dLAoJCQlzZWxmLnNsb3RMaXN0LAoJCQlzZWxmLnBzZXVkb1Nsb3RMaXN0LAoJCQlzZWxmLmlzSW5kZXhhYmxlLmlmIHsKCQkJCXNlbGYKCQkJCS5pbmRpY2VzCgkJCQkudGFrZShtYXhJbmRpY2VzKQoJCQkJLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJZWFjaC5kaXNwbGF5U3RyaW5nIC0+IHNlbGZbZWFjaF0KCQkJCX0KCQkJfSB7CgkJCQlbXQoJCQl9CgkJXS5jYXRlbmF0ZQoJfQ==",
  function (_self, _maxIndices) {
    return _catenate_1([
      [_hyphenMinusGreaterThanSign_2("Type", _typeDefinition_1(_self))],
      _slotList_1(_self),
      _pseudoSlotList_1(_self),
      _if_3(_isIndexable_1(_self), function () {
        return _collect_2(
          _take_2(_indices_1(_self), _maxIndices),
          function (_each) {
            return _hyphenMinusGreaterThanSign_2(
              _displayString_1(_each),
              _at_2(_self, _each),
            );
          },
        );
      }, function () {
        return [];
      }),
    ]);
  },
], [
  ["isIdentical", "equalsSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEBPYmplY3QsIEBPYmplY3QpIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxID09PSBwMjsKCQk+Cgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 === p2;
  },
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
], [["isJson"], ["self"], "eyA6c2VsZiB8CgkJZmFsc2UKCX0=", function (_self) {
  return false;
}], [["isLiteral"], ["self"], "eyA6c2VsZiB8CgkJZmFsc2UKCX0=", function (_self) {
  return false;
}], [
  ["isNonidentical", "exclamationMarkEqualsSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgPT0gb3BlcmFuZCkubm90Cgl9",
  function (_self, _operand) {
    return _not_1(_equalsSignEqualsSign_2(_self, _operand));
  },
], [
  ["leftIdentity"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYKCX0=",
  function (_self, _anObject) {
    return _self;
  },
], [
  ["notificationMessage"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJJyU6ICU6ICglKScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnR5cGVOYW1lLAoJCQkJbWVzc2FnZSwKCQkJCXNlbGYucHJpbnRTdHJpbmdMaW1pdGVkVG8oMTYpCgkJCV0KCQkpCgl9",
  function (_self, _message) {
    return _format_2("%: %: (%)", [
      _typeName_1(_self),
      _message,
      _printStringLimitedTo_2(_self, 16n),
    ]);
  },
], [
  ["notify"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc3lzdGVtLnByaW50TGluZShzZWxmLm5vdGlmaWNhdGlvbk1lc3NhZ2UobWVzc2FnZSkpOwoJCXNlbGYKCX0=",
  function (_self, _message) {
    _printLine_2(_system, _notificationMessage_2(_self, _message));
    return _self;
  },
], [
  ["perform"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJbGV0IGYvMSA9IHN5c3RlbS5tZXRob2RMb29rdXBBdFR5cGUoYVN0cmluZywgMSwgc2VsZi50eXBlTmFtZSkuY29tcGlsZWRGdW5jdGlvbjsKCQlmKHNlbGYpCgl9",
  function (_self, _aString) {
    let _f_1 = _compiledFunction_1(
      _methodLookupAtType_4(_system, _aString, 1n, _typeName_1(_self)),
    );
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_self);
  },
], [
  ["perform"],
  ["self", "aString", "aValue"],
  "eyA6c2VsZiA6YVN0cmluZyA6YVZhbHVlIHwKCQlsZXQgZi8yID0gc3lzdGVtLm1ldGhvZExvb2t1cEF0VHlwZShhU3RyaW5nLCAyLCBzZWxmLnR5cGVOYW1lKS5jb21waWxlZEZ1bmN0aW9uOwoJCWYoc2VsZiwgYVZhbHVlKQoJfQ==",
  function (_self, _aString, _aValue) {
    let _f_2 = _compiledFunction_1(
      _methodLookupAtType_4(_system, _aString, 2n, _typeName_1(_self)),
    );
    sl.splArityCheck(
      _f_2,
      2,
      "Initializer: _f_2",
    );
    return _f_2(_self, _aValue);
  },
], [
  ["primitiveObjectDeepCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEBPYmplY3QpIC0+IEBPYmplY3QgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return structuredClone(p1);
  },
], [
  ["primitiveObjectShallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEBPYmplY3QpIC0+IEBPYmplY3QgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBPYmplY3QuYXNzaWduKHt9LCBwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Object.assign({}, p1);
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlTmFtZS53aXRoSW5kZWZpbml0ZUFydGljbGUKCX0=",
  function (_self) {
    return _withIndefiniteArticle_1(_typeName_1(_self));
  },
], [
  ["printStringLimitedTo"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLnByaW50U3RyaW5nOwoJCShhbnN3ZXIuc2l6ZSA+IGNvdW50KS5pZiB7CgkJCWFuc3dlci5hYmJyZXZpYXRlVG8oY291bnQpCgkJfSB7CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _count) {
    let _answer = _printString_1(_self);
    return _if_3(_greaterThanSign_2(_size_1(_answer), _count), function () {
      return _abbreviateTo_2(_answer, _count);
    }, function () {
      return _answer;
    });
  },
], [
  ["pseudoSlotList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wc2V1ZG9TbG90TmFtZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaCAtPiBzZWxmLnBlcmZvcm0oZWFjaCkKCQl9Cgl9",
  function (_self) {
    return _collect_2(_pseudoSlotNameList_1(_self), function (_each) {
      return _hyphenMinusGreaterThanSign_2(_each, _perform_2(_self, _each));
    });
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJW10KCX0=",
  function (_self) {
    return [];
  },
], [
  ["rightIdentity"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0Cgl9",
  function (_self, _anObject) {
    return _anObject;
  },
], [
  ["slotList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS50eXBlRGVmaW5pdGlvbgoJCS5zbG90TmFtZUxpc3QKCQkuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaCAtPiBzZWxmLnBlcmZvcm0oZWFjaCkKCQl9Cgl9",
  function (_self) {
    return _collect_2(
      _slotNameList_1(_typeDefinition_1(_self)),
      function (_each) {
        return _hyphenMinusGreaterThanSign_2(_each, _perform_2(_self, _each));
      },
    );
  },
], [
  ["slotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlRGVmaW5pdGlvbi5zbG90TmFtZUxpc3QKCX0=",
  function (_self) {
    return _slotNameList_1(_typeDefinition_1(_self));
  },
], [
  ["slotValueList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlRGVmaW5pdGlvbi5zbG90TmFtZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJc2VsZi51bmNoZWNrZWRTbG90UmVhZChlYWNoKQoJCX0KCX0=",
  function (_self) {
    return _collect_2(
      _slotNameList_1(_typeDefinition_1(_self)),
      function (_each) {
        return _uncheckedSlotRead_2(_self, _each);
      },
    );
  },
], [
  ["typeDefinition"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnR5cGVMb29rdXAoc2VsZi50eXBlTmFtZSkKCX0=",
  function (_self) {
    return _typeLookup_2(_system, _typeName_1(_self));
  },
], [
  ["typeName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEBPYmplY3QpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNsLnR5cGVOYW1lKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return sl.typeName(p1);
  },
], [
  ["uncheckedSlotRead"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMVtwMl07CgkJPgoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1[p2];
  },
], [
  ["uncheckedSlotReadList"],
  ["self", "keyList"],
  "eyA6c2VsZiA6a2V5TGlzdCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleUxpc3Q7CgkJcmV0dXJuIHAyLm1hcCgoa2V5KSA9PiBwMVtrZXldKTsKCQk+Cgl9",
  function (_self, _keyList) {
    const p1 = _self;
    const p2 = _keyList;
    return p2.map((key) => p1[key]);
  },
], [
  ["uncheckedSlotWrite"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCBwMyA9IF92YWx1ZTsKCQlwMVtwMl0gPSBwMzsKCQk+CgkJbmlsCgl9",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    p1[p2] = p3;
    return null;
  },
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3ZhbHVlJykKCX0=",
  function (_self) {
    return _shouldNotImplement_2(_self, "value");
  },
], [
  ["warning"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJc2VsZi5lcnJvclZhbHVlKG1lc3NhZ2UsIHBhcmFtZXRlcnMpLmRlc2NyaXB0aW9uLnByaW50TGluZTsKCQlzZWxmCgl9",
  function (_self, _message, _parameters) {
    _printLine_1(_description_1(_errorValue_3(_self, _message, _parameters)));
    return _self;
  },
], [
  ["warning"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi53YXJuaW5nKG1lc3NhZ2UsIFtdKQoJfQ==",
  function (_self, _message) {
    return _warning_3(_self, _message, []);
  },
], [["yourself"], ["self"], "eyA6c2VsZiB8CgkJc2VsZgoJfQ==", function (_self) {
  return _self;
}]]);
