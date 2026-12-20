_declareType_6(
  "Record",
  true,
  "Record",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Json",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Dictionary",
  ],
  [],
  null,
);
_declareMethodList_3(["Record"], "Record", [[
  ["Dictionary", "recordToDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGljdGlvbmFyeShzZWxmLmFzc29jaWF0aW9ucykKCX0=",
  function (_self) {
    return _Dictionary_1(_associations_1(_self));
  },
], [
  ["Record", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCWlmKE9iamVjdC5oYXNPd24ocDEsIHAyKSkgewoJCQlyZXR1cm4gcDFbcDJdOwoJCX0KCQk+CgkJaWZBYnNlbnQoKQoJfQ==",
  function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    );
    const p1 = _self;
    const p2 = _key;
    if (Object.hasOwn(p1, p2)) {
      return p1[p2];
    }
    return _ifAbsent_0();
  },
], [["comparator"], ["self"], "eyA6c2VsZiB8CgkJPT0KCX0=", function (_self) {
  return _equalsSignEqualsSign_2;
}], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKGNvbmNpc2VQcmludFN0cmluZy8xKQoJfQ==",
  function (_self) {
    return _storeStringUsing_2(_self, _concisePrintString_1);
  },
], [
  ["encodeIni"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlY29yZCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2wuZW5jb2RlSW5pKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return sl.encodeIni(p1);
  },
], [
  ["encodeJson", "recordToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwQWxsU2F0aXNmeShpc0pzb24vMSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZEVuY29kZUpzb24KCQl9IHsKCQkJc2VsZi5lcnJvcignZW5jb2RlSnNvbjogaW52YWxpZCBpdGVtcycpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_deepAllSatisfy_2(_self, _isJson_1), function () {
      return _uncheckedEncodeJson_1(_self);
    }, function () {
      return _error_2(_self, "encodeJson: invalid items");
    });
  },
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoUmVjb3JkKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9rZXk7CgkJcmV0dXJuIE9iamVjdC5oYXNPd24ocDEsIHAyKTsKCQk+Cgl9",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return Object.hasOwn(p1, p2);
  },
], [
  ["isJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzSnNvbi8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_self, _isJson_1);
  },
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzTGl0ZXJhbC8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_self, _isLiteral_1);
  },
], [
  ["keyType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknU3RyaW5nJwoJfQ==",
  function (_unused) {
    return "String";
  },
], [
  ["keys", "indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlY29yZCkgLT4gU3RyaW5nW10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBPYmplY3Qua2V5cyhwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Object.keys(p1);
  },
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMjsKCQljb25zdCBmID0gKGl0ZW0pID0+IHAyKGl0ZW1bMC4wXSwgaXRlbVsxLjBdKTsKCQlPYmplY3QuZW50cmllcyhwMSkuZm9yRWFjaChmKTsKCQk+CgkJbmlsCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );
    const p1 = _self;
    const p2 = _aFunction_2;
    const f = (item) => p2(item[0.0], item[1.0]);
    Object.entries(p1).forEach(f);
    return null;
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHByaW50U3RyaW5nLzEpCgl9",
  function (_self) {
    return _storeStringUsing_2(_self, _printString_1);
  },
], [
  ["propertyRead"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMVtwMl07CgkJPgoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1[p2];
  },
], [
  ["propertyWrite"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCBwMyA9IF92YWx1ZTsKCQlwMVtwMl0gPSBwMzsKCQk+CgkJdmFsdWUKCX0=",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    p1[p2] = p3;
    return _value;
  },
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCBwMyA9IF92YWx1ZTsKCQlpZihzbC5pc0pzU3RyaW5nKHAyKSkgewoJCQlwMVtwMl0gPSBwMzsKCQkJcmV0dXJuIHAzOwoJCX0KCQk+CgkJc2VsZi5lcnJvcigncHV0IToga2V5IG5vdCBhIHN0cmluZycsIFtrZXksIGtleS50eXBlTmFtZV0pCgl9",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    if (sl.isJsString(p2)) {
      p1[p2] = p3;
      return p3;
    }
    return _error_3(_self, "put!: key not a string", [_key, _typeName_1(_key)]);
  },
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQlpZihPYmplY3QuaGFzT3duKHAxLCBwMikpIHsKCQkJY29uc3QgcmVtb3ZlZCA9IHAxW3AyXTsKCQkJZGVsZXRlIHAxW3AyXTsKCQkJcmV0dXJuIHJlbW92ZWQ7CgkJfQoJCT4KCQlhRnVuY3Rpb24oKQoJfQ==",
  function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    );
    const p1 = _self;
    const p2 = _key;
    if (Object.hasOwn(p1, p2)) {
      const removed = p1[p2];
      delete p1[p2];
      return removed;
    }
    return _aFunction_0();
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlY29yZCkgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChPYmplY3Qua2V5cyhwMSkubGVuZ3RoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(Object.keys(p1).length);
  },
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjb3JkLzAuZW1wdHlTcGVjaWVzCgl9",
  function (_self) {
    return _emptySpecies_1(_Record_0);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHN0b3JlU3RyaW5nLzEpCgl9",
  function (_self) {
    return _storeStringUsing_2(_self, _storeString_1);
  },
], [
  ["storeStringUsing"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBmb3JtYXRLZXkgPSB7IDprIHwKCQkJay5pbmNsdWRlcygnICcpLmlmIHsKCQkJCWsuc3RvcmVTdHJpbmcKCQkJfSB7CgkJCQlrCgkJCX0KCQl9OwoJCXNlbGYuc3RvcmVTdHJpbmdMaXRlcmFsKAoJCQknKDopJywKCQkJJygnLCAnKScsCgkJCWZvcm1hdEtleS8xLCAnOiAnLCBhRnVuY3Rpb24vMQoJCSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _formatKey_1 = function (_k) {
      return _if_3(_includes_2(_k, " "), function () {
        return _storeString_1(_k);
      }, function () {
        return _k;
      });
    };
    sl.splArityCheck(
      _formatKey_1,
      1,
      "Initializer: _formatKey_1",
    );
    return _storeStringLiteral_7(
      _self,
      "(:)",
      "(",
      ")",
      _formatKey_1,
      ": ",
      _aFunction_1,
    );
  },
], [
  ["uncheckedAt"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMVtwMl07CgkJPgoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1[p2];
  },
], [
  ["uncheckedPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCBwMyA9IF92YWx1ZTsKCQlwMVtwMl0gPSBwMzsKCQk+CgkJdmFsdWUKCX0=",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    p1[p2] = p3;
    return _value;
  },
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBPYmplY3QudmFsdWVzKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Object.values(p1);
  },
]]);
_declareMethodList_3(["List"], "Record", [[
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Fzc29jaWF0aW9uTGlzdC5pZiB7CgkJCXNlbGYuY29sbGVjdChrZXlBbmRWYWx1ZS8xKS5tYXRyaXhUb1JlY29yZAoJCX0gewoJCQlzZWxmLm1hdHJpeFRvUmVjb3JkCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isAssociationList_1(_self), function () {
      return _matrixToRecord_1(_collect_2(_self, _keyAndValue_1));
    }, function () {
      return _matrixToRecord_1(_self);
    });
  },
], [
  ["matrixToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmlzTGlzdCAmIHsKCQkJCWVhY2guc2l6ZSA9IDIgJiB7CgkJCQkJZWFjaC5hdCgxKS5pc1N0cmluZwoJCQkJfQoJCQl9CgkJfS5pZiB7CgkJCXNlbGYudW5jaGVja2VkTWF0cml4VG9SZWNvcmQKCQl9IHsKCQkJc2VsZi5lcnJvcignTGlzdD4+bWF0cml4VG9SZWNvcmQnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(
      _allSatisfy_2(_self, function (_each) {
        return _ampersand_2(_isList_1(_each), function () {
          return _ampersand_2(_equalsSign_2(_size_1(_each), 2n), function () {
            return _isString_1(_at_2(_each, 1n));
          });
        });
      }),
      function () {
        return _uncheckedMatrixToRecord_1(_self);
      },
      function () {
        return _error_2(_self, "List>>matrixToRecord");
      },
    );
  },
], [
  ["uncheckedMatrixToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKExpc3QpIC0+IFJlY29yZCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE9iamVjdC5mcm9tRW50cmllcyhwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Object.fromEntries(p1);
  },
]]);
_declareMethodList_3(["Void"], "Record", [[
  ["Record"],
  [],
  "ewoJCTxwcmltaXRpdmU6CS8qICgpIC0+IFJlY29yZCAqLwoJCXJldHVybiBPYmplY3QuY3JlYXRlKG51bGwpOwoJCT4KCX0=",
  function () {
    return Object.create(null);
  },
]]);
_declareMethodList_3(["String"], "Record", [[
  ["parseUnquotedAttributeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53b3Jkcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgcGFydHMgPSBlYWNoLnNwbGl0T24oJz0nKTsKCQkJcGFydHNbMV0gLT4gKHBhcnRzLnNpemUgPSAxKS5pZiB7CgkJCQkndHJ1ZScKCQkJfSB7CgkJCQlwYXJ0c1syXQoJCQl9CgkJfS5SZWNvcmQKCX0=",
  function (_self) {
    return _Record_1(_collect_2(_words_1(_self), function (_each) {
      let _parts = _splitOn_2(_each, "=");
      return _hyphenMinusGreaterThanSign_2(
        _at_2(_parts, 1n),
        _if_3(_equalsSign_2(_size_1(_parts), 1n), function () {
          return "true";
        }, function () {
          return _at_2(_parts, 2n);
        }),
      );
    }));
  },
]]);
