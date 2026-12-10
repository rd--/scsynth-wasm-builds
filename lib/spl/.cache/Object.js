_declareTrait_2("@Object", "Object");
_declareMethodList_3(["@Object"], "Object", [[
  ["abbreviatedPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlTmFtZS53aXRoSW5kZWZpbml0ZUFydGljbGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withIndefiniteArticle_1(_typeName_1(_self));
  }, ["self"]),
], [
  ["assert"],
  ["self", "aString", "aFunction/0"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzAgfAoJCWFGdW5jdGlvbigpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdBc3NlcnRpb24gZmFpbGVkJywgW2FTdHJpbmddKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aString, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aString, _aFunction_0",
    ); /* Statements */
    return _if_3(
      _aFunction_0(),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Assertion failed", [_aString]);
      }, []),
    );
  }, ["self", "aString", "aFunction/0"]),
], [
  ["assert"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuYXNzZXJ0KCcqdW5rbm93biBjb250ZXh0KicsIGFGdW5jdGlvbi8wKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _assert_3(_self, "*unknown context*", _aFunction_0);
  }, ["self", "aFunction/0"]),
], [
  ["caseOf"],
  ["self", "aCollection", "otherwise/0"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOm90aGVyd2lzZS8wIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJYUNvbGxlY3Rpb24uYXNzb2NpYXRpb25zRG8geyA6ZWFjaCB8CgkJCQkoZWFjaC5rZXkgPSBzZWxmKS5pZlRydWUgewoJCQkJCWxldCBmLzAgPSBlYWNoLnZhbHVlOwoJCQkJCWYoKS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJb3RoZXJ3aXNlKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection, _otherwise_0) {
    sl.splArityCheck(
      _otherwise_0,
      0,
      "Function definition: _self, _aCollection, _otherwise_0",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _associationsDo_2(
        _aCollection,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_key_1(_each), _self),
            sl.annotateFunction(function () {
              /* Statements */
              let _f_0 = _value_1(_each);
              sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
              return _return_1(_f_0());
            }, []),
          );
        }, ["each"]),
      );
      return _otherwise_0();
    }, ["return/1"]));
  }, ["self", "aCollection", "otherwise/0"]),
], [
  ["caseOf"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuY2FzZU9mKGFDb2xsZWN0aW9uKSB7CgkJCXNlbGYuY2FzZU9mRXJyb3IKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _caseOf_3(
      _self,
      _aCollection,
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOfError_1(_self);
      }, []),
    );
  }, ["self", "aCollection"]),
], [
  ["caseOfError"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignQE9iamVjdD4+Y2FzZU9mRXJyb3I6IGNhc2Ugbm90IGZvdW5kIGFuZCBubyBvdGhlcndpc2UgY2xhdXNlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(
      _self,
      "@Object>>caseOfError: case not found and no otherwise clause",
    );
  }, ["self"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmludFN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _printString_1(_self);
  }, ["self"]),
], [
  ["constant"],
  ["self", "argumentCount"],
  "eyA6c2VsZiA6YXJndW1lbnRDb3VudCB8CgkJYXJndW1lbnRDb3VudC5jYXNlT2YoCgkJCVsKCQkJCTAgLT4gewoJCQkJCXsKCQkJCQkJc2VsZgoJCQkJCX0KCQkJCX0sCgkJCQkxIC0+IHsKCQkJCQl7IDp1bnVzZWRPYmplY3QgfAoJCQkJCQlzZWxmCgkJCQkJfQoJCQkJfSwKCQkJCTIgLT4gewoJCQkJCXsgOnVudXNlZEZpcnN0QXJndW1lbnQgOnVudXNlZFNlY29uZEFyZ3VtZW50IHwKCQkJCQkJc2VsZgoJCQkJCX0KCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _argumentCount) {
    /* Statements */
    return _caseOf_2(_argumentCount, [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_unusedObject) {
            /* Statements */
            return _self;
          }, ["unusedObject"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(
            function (_unusedFirstArgument, _unusedSecondArgument) {
              /* Statements */
              return _self;
            },
            ["unusedFirstArgument", "unusedSecondArgument"],
          );
        }, []),
      ),
    ]);
  }, ["self", "argumentCount"]),
], [
  ["constant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb25zdGFudCgxKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _constant_2(_self, 1n);
  }, ["self"]),
], [
  ["displayString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb25jaXNlUHJpbnRTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _concisePrintString_1(_self);
  }, ["self"]),
], [
  ["error"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJc2VsZi5lcnJvclZhbHVlKG1lc3NhZ2UsIHBhcmFtZXRlcnMpLnNpZ25hbAoJfQ==",
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    return _signal_1(_errorValue_3(_self, _message, _parameters));
  }, ["self", "message", "parameters"]),
], [
  ["error"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5lcnJvcihtZXNzYWdlLCBbXSkKCX0=",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _error_3(_self, _message, []);
  }, ["self", "message"]),
], [
  ["errorMessage"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJJyU6ICU6ICU6ICglKScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnR5cGVOYW1lLAoJCQkJbWVzc2FnZSwKCQkJCXBhcmFtZXRlcnMucHJpbnRTdHJpbmcsCgkJCQlzZWxmLnByaW50U3RyaW5nTGltaXRlZFRvKDE2KQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    return _format_2("%: %: %: (%)", [
      _typeName_1(_self),
      _message,
      _printString_1(_parameters),
      _printStringLimitedTo_2(_self, 16n),
    ]);
  }, ["self", "message", "parameters"]),
], [
  ["errorValue"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJbGV0IGRlc2NyaXB0aW9uID0gc2VsZi5lcnJvck1lc3NhZ2UobWVzc2FnZSwgcGFyYW1ldGVycyk7CgkJRXJyb3IoZGVzY3JpcHRpb24pCgl9",
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    let _description = _errorMessage_3(_self, _message, _parameters);
    return _Error_1(_description);
  }, ["self", "message", "parameters"]),
], [
  ["identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["inspectAsList"],
  ["self", "maxIndices"],
  "eyA6c2VsZiA6bWF4SW5kaWNlcyB8CgkJWwoJCQlbJ1R5cGUnIC0+IHNlbGYudHlwZURlZmluaXRpb25dLAoJCQlzZWxmLnNsb3RMaXN0LAoJCQlzZWxmLnBzZXVkb1Nsb3RMaXN0LAoJCQlzZWxmLmlzSW5kZXhhYmxlLmlmIHsKCQkJCXNlbGYKCQkJCS5pbmRpY2VzCgkJCQkudGFrZShtYXhJbmRpY2VzKQoJCQkJLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJZWFjaC5kaXNwbGF5U3RyaW5nIC0+IHNlbGZbZWFjaF0KCQkJCX0KCQkJfSB7CgkJCQlbXQoJCQl9CgkJXS5jYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_self, _maxIndices) {
    /* Statements */
    return _catenate_1([
      [_hyphenMinusGreaterThanSign_2("Type", _typeDefinition_1(_self))],
      _slotList_1(_self),
      _pseudoSlotList_1(_self),
      _if_3(
        _isIndexable_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(
            _take_2(_indices_1(_self), _maxIndices),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _hyphenMinusGreaterThanSign_2(
                _displayString_1(_each),
                _at_2(_self, _each),
              );
            }, ["each"]),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
      ),
    ]);
  }, ["self", "maxIndices"]),
], [
  ["isIdentical", "equalsSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJX3NlbGYgPT09IF9vcGVyYW5kCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return sl.boolean(
      _self === _operand,
    );
  }, ["self", "operand"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isNonidentical", "exclamationMarkEqualsSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJX3NlbGYgIT09IF9vcGVyYW5kCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return sl.boolean(
      _self !== _operand,
    );
  }, ["self", "operand"]),
], [
  ["leftIdentity"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _self;
  }, ["self", "anObject"]),
], [
  ["notificationMessage"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJJyU6ICU6ICglKScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnR5cGVOYW1lLAoJCQkJbWVzc2FnZSwKCQkJCXNlbGYucHJpbnRTdHJpbmdMaW1pdGVkVG8oMTYpCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _format_2("%: %: (%)", [
      _typeName_1(_self),
      _message,
      _printStringLimitedTo_2(_self, 16n),
    ]);
  }, ["self", "message"]),
], [
  ["notify"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc3lzdGVtLnByaW50TGluZShzZWxmLm5vdGlmaWNhdGlvbk1lc3NhZ2UobWVzc2FnZSkpOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    _printLine_2(_system, _notificationMessage_2(_self, _message));
    return _self;
  }, ["self", "message"]),
], [
  ["perform"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJbGV0IGYvMSA9IHN5c3RlbS5tZXRob2RMb29rdXBBdFR5cGUoYVN0cmluZywgMSwgc2VsZi50eXBlTmFtZSkuY29tcGlsZWRGdW5jdGlvbjsKCQlmKHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    let _f_1 = _compiledFunction_1(
      _methodLookupAtType_4(_system, _aString, 1n, _typeName_1(_self)),
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self", "aString"]),
], [
  ["perform"],
  ["self", "aString", "aValue"],
  "eyA6c2VsZiA6YVN0cmluZyA6YVZhbHVlIHwKCQlsZXQgZi8yID0gc3lzdGVtLm1ldGhvZExvb2t1cEF0VHlwZShhU3RyaW5nLCAyLCBzZWxmLnR5cGVOYW1lKS5jb21waWxlZEZ1bmN0aW9uOwoJCWYoc2VsZiwgYVZhbHVlKQoJfQ==",
  sl.annotateFunction(function (_self, _aString, _aValue) {
    /* Statements */
    let _f_2 = _compiledFunction_1(
      _methodLookupAtType_4(_system, _aString, 2n, _typeName_1(_self)),
    );
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_self, _aValue);
  }, ["self", "aString", "aValue"]),
], [
  ["primitiveObjectDeepCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc3RydWN0dXJlZENsb25lKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return structuredClone(_self);
  }, ["self"]),
], [
  ["primitiveObjectShallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.assign({}, _self);
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlTmFtZS53aXRoSW5kZWZpbml0ZUFydGljbGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withIndefiniteArticle_1(_typeName_1(_self));
  }, ["self"]),
], [
  ["printStringLimitedTo"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLnByaW50U3RyaW5nOwoJCShhbnN3ZXIuc2l6ZSA+IGNvdW50KS5pZiB7CgkJCWFuc3dlci5hYmJyZXZpYXRlVG8oY291bnQpCgkJfSB7CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _count) {
    /* Statements */
    let _answer = _printString_1(_self);
    return _if_3(
      _greaterThanSign_2(_size_1(_answer), _count),
      sl.annotateFunction(function () {
        /* Statements */
        return _abbreviateTo_2(_answer, _count);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self", "count"]),
], [
  ["pseudoSlotList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wc2V1ZG9TbG90TmFtZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaCAtPiBzZWxmLnBlcmZvcm0oZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _pseudoSlotNameList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_each, _perform_2(_self, _each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJW10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [];
  }, ["self"]),
], [
  ["rightIdentity"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["slotList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS50eXBlRGVmaW5pdGlvbgoJCS5zbG90TmFtZUxpc3QKCQkuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaCAtPiBzZWxmLnBlcmZvcm0oZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _slotNameList_1(_typeDefinition_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_each, _perform_2(_self, _each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["slotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlRGVmaW5pdGlvbi5zbG90TmFtZUxpc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _slotNameList_1(_typeDefinition_1(_self));
  }, ["self"]),
], [
  ["slotValueList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlRGVmaW5pdGlvbi5zbG90TmFtZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJc2VsZi51bmNoZWNrZWRTbG90UmVhZChlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _slotNameList_1(_typeDefinition_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _uncheckedSlotRead_2(_self, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["then"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYUZ1bmN0aW9uCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _aFunction_1(_self);
  }, ["self", "aFunction/1"]),
], [
  ["typeDefinition"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnR5cGVMb29rdXAoc2VsZi50eXBlTmFtZSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeLookup_2(_system, _typeName_1(_self));
  }, ["self"]),
], [
  ["typeName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlzbC5zcGxUeXBlTmFtZShfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      sl.splTypeName(_self),
    );
  }, ["self"]),
], [
  ["uncheckedSlotRead"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZltfa2V5XTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self[_key];
  }, ["self", "key"]),
], [
  ["uncheckedSlotReadList"],
  ["self", "keyList"],
  "eyA6c2VsZiA6a2V5TGlzdCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX2tleUxpc3QubWFwKAoJCQlmdW5jdGlvbiAoa2V5KSB7CgkJCQlyZXR1cm4gX3NlbGZba2V5XTsKCQkJfQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _keyList) {
    /* Primitive */
    return _keyList.map(
      function (key) {
        return _self[key];
      },
    );
  }, ["self", "keyList"]),
], [
  ["uncheckedSlotWrite"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZltfa2V5XSA9IF92YWx1ZTsKCQk+CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self[_key] = _value;
    /* Statements */
    return null;
  }, ["self", "key", "value"]),
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3ZhbHVlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shouldNotImplement_2(_self, "value");
  }, ["self"]),
], [
  ["warning"],
  ["self", "message", "parameters"],
  "eyA6c2VsZiA6bWVzc2FnZSA6cGFyYW1ldGVycyB8CgkJc2VsZi5lcnJvclZhbHVlKG1lc3NhZ2UsIHBhcmFtZXRlcnMpLmRlc2NyaXB0aW9uLnByaW50TGluZTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    _printLine_1(_description_1(_errorValue_3(_self, _message, _parameters)));
    return _self;
  }, ["self", "message", "parameters"]),
], [
  ["warning"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi53YXJuaW5nKG1lc3NhZ2UsIFtdKQoJfQ==",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _warning_3(_self, _message, []);
  }, ["self", "message"]),
], [
  ["yourself"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
]]);
