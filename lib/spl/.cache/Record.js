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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Dictionary_1(_associations_1(_self));
  }, ["self"]),
], [
  ["Record", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["atIfAbsent"],
  ["self", "aString", "ifAbsent/0"],
  "eyA6c2VsZiA6YVN0cmluZyA6aWZBYnNlbnQvMCB8CgkJPHByaW1pdGl2ZToKCQlpZihPYmplY3QuaGFzT3duKF9zZWxmLCBfYVN0cmluZykpIHsKCQkJcmV0dXJuIF9zZWxmW19hU3RyaW5nXTsKCQl9CgkJPgoJCWlmQWJzZW50KCkKCX0=",
  sl.annotateFunction(function (_self, _aString, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _aString, _ifAbsent_0",
    ); /* Primitive */
    if (Object.hasOwn(_self, _aString)) {
      return _self[_aString];
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "aString", "ifAbsent/0"]),
], [
  ["comparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJPT0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSignEqualsSign_2;
  }, ["self"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKGNvbmNpc2VQcmludFN0cmluZy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _concisePrintString_1);
  }, ["self"]),
], [
  ["encodeIni"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZW5jb2RlSW5pKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.encodeIni(_self);
  }, ["self"]),
], [
  ["encodeJson", "recordToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwQWxsU2F0aXNmeShpc0pzb24vMSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZEVuY29kZUpzb24KCQl9IHsKCQkJc2VsZi5lcnJvcignZW5jb2RlSnNvbjogaW52YWxpZCBpdGVtcycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _deepAllSatisfy_2(_self, _isJson_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedEncodeJson_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "encodeJson: invalid items");
      }, []),
    );
  }, ["self"]),
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBPYmplY3QuaGFzT3duKF9zZWxmLCBfa2V5KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return Object.hasOwn(_self, _key);
  }, ["self", "key"]),
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gT2JqZWN0LmtleXMoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.keys(_self);
  }, ["self"]),
], [
  ["isJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzSnNvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isJson_1);
  }, ["self"]),
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzTGl0ZXJhbC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isLiteral_1);
  }, ["self"]),
], [
  ["keyType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknU3RyaW5nJwoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "String";
  }, ["unused"]),
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJT2JqZWN0LmVudHJpZXMoX3NlbGYpLmZvckVhY2goZnVuY3Rpb24oZW50cnkpIHsKCQkJX2FGdW5jdGlvbl8yKGVudHJ5WzBdLCBlbnRyeVsxXSk7CgkJfSk7CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Primitive */
    Object.entries(_self).forEach(function (entry) {
      _aFunction_2(entry[0], entry[1]);
    });
    /* Statements */
    return null;
  }, ["self", "aFunction/2"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHByaW50U3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _printString_1);
  }, ["self"]),
], [
  ["propertyRead"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGZbX2FTdHJpbmddOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self[_aString];
  }, ["self", "aString"]),
], [
  ["propertyWrite"],
  ["self", "aString", "anObject"],
  "eyA6c2VsZiA6YVN0cmluZyA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmW19hU3RyaW5nXSA9IF9hbk9iamVjdDsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aString, _anObject) {
    /* Primitive */
    return _self[_aString] = _anObject;
  }, ["self", "aString", "anObject"]),
], [
  ["putInPlace"],
  ["self", "aString", "anObject"],
  "eyA6c2VsZiA6YVN0cmluZyA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJaWYodHlwZW9mIF9hU3RyaW5nID09PSAnc3RyaW5nJykgewoJCQlfc2VsZltfYVN0cmluZ10gPSBfYW5PYmplY3Q7CgkJCXJldHVybiBfYW5PYmplY3Q7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdwdXQhOiBrZXkgbm90IGEgc3RyaW5nJywgW2FTdHJpbmcudHlwZU5hbWVdKQoJfQ==",
  sl.annotateFunction(function (_self, _aString, _anObject) {
    /* Primitive */
    if (typeof _aString === "string") {
      _self[_aString] = _anObject;
      return _anObject;
    }
    /* Statements */
    return _error_3(_self, "put!: key not a string", [_typeName_1(_aString)]);
  }, ["self", "aString", "anObject"]),
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24gfAoJCTxwcmltaXRpdmU6CgkJaWYoT2JqZWN0Lmhhc093bihfc2VsZiwgX2tleSkpIHsKCQkJY29uc3QgcmVtb3ZlZCA9IF9zZWxmW19rZXldOwoJCQlkZWxldGUgX3NlbGZbX2tleV07CgkJCXJldHVybiByZW1vdmVkOwoJCX0gZWxzZSB7CgkJCXJldHVybiBfYUZ1bmN0aW9uKCk7CgkJfQoJCT4KCX0=",
  sl.annotateFunction(function (_self, _key, _aFunction) {
    /* Primitive */
    if (Object.hasOwn(_self, _key)) {
      const removed = _self[_key];
      delete _self[_key];
      return removed;
    } else {
      return _aFunction();
    }
  }, ["self", "key", "aFunction"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKAoJCQlPYmplY3Qua2V5cyhfc2VsZikubGVuZ3RoCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(
      Object.keys(_self).length,
    );
  }, ["self"]),
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjb3JkLzAuZW1wdHlTcGVjaWVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _emptySpecies_1(_Record_0);
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHN0b3JlU3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _storeString_1);
  }, ["self"]),
], [
  ["storeStringUsing"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBmb3JtYXRLZXkgPSB7IDprIHwKCQkJay5pbmNsdWRlcygnICcpLmlmIHsKCQkJCWsuc3RvcmVTdHJpbmcKCQkJfSB7CgkJCQlrCgkJCX0KCQl9OwoJCXNlbGYuc3RvcmVTdHJpbmdMaXRlcmFsKAoJCQknKDopJywKCQkJJygnLCAnKScsCgkJCWZvcm1hdEtleS8xLCAnOiAnLCBhRnVuY3Rpb24vMQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _formatKey_1 = sl.annotateFunction(function (_k) {
      /* Statements */
      return _if_3(
        _includes_2(_k, " "),
        sl.annotateFunction(function () {
          /* Statements */
          return _storeString_1(_k);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _k;
        }, []),
      );
    }, ["k"]);
    sl.splArityCheck(_formatKey_1, 1, "Initializer: _formatKey_1");
    return _storeStringLiteral_7(
      _self,
      "(:)",
      "(",
      ")",
      _formatKey_1,
      ": ",
      _aFunction_1,
    );
  }, ["self", "aFunction/1"]),
], [
  ["uncheckedAt"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZltfa2V5XTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self[_key];
  }, ["self", "key"]),
], [
  ["uncheckedPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZltfa2V5XSA9IF92YWx1ZTsKCQk+CgkJdmFsdWUKCX0=",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self[_key] = _value;
    /* Statements */
    return _value;
  }, ["self", "key", "value"]),
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gT2JqZWN0LnZhbHVlcyhfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.values(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Record", [[
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Fzc29jaWF0aW9uTGlzdC5pZiB7CgkJCXNlbGYuY29sbGVjdChrZXlBbmRWYWx1ZS8xKS5tYXRyaXhUb1JlY29yZAoJCX0gewoJCQlzZWxmLm1hdHJpeFRvUmVjb3JkCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isAssociationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _matrixToRecord_1(_collect_2(_self, _keyAndValue_1));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _matrixToRecord_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["matrixToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmlzTGlzdCAmIHsKCQkJCWVhY2guc2l6ZSA9IDIgJiB7CgkJCQkJZWFjaC5hdCgxKS5pc1N0cmluZwoJCQkJfQoJCQl9CgkJfS5pZiB7CgkJCXNlbGYudW5jaGVja2VkTWF0cml4VG9SZWNvcmQKCQl9IHsKCQkJc2VsZi5lcnJvcignTGlzdD4+bWF0cml4VG9SZWNvcmQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ampersand_2(
            _isList_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _equalsSign_2(_size_1(_each), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isString_1(_at_2(_each, 1n));
                }, []),
              );
            }, []),
          );
        }, ["each"]),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedMatrixToRecord_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>matrixToRecord");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedMatrixToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gT2JqZWN0LmZyb21FbnRyaWVzKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.fromEntries(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Record", [[
  ["Record"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIE9iamVjdC5jcmVhdGUobnVsbCk7CgkJPgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return Object.create(null);
  }, []),
]]);
_declareMethodList_3(["String"], "Record", [[
  ["parseUnquotedAttributeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53b3Jkcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgcGFydHMgPSBlYWNoLnNwbGl0T24oJz0nKTsKCQkJcGFydHNbMV0gLT4gKHBhcnRzLnNpemUgPSAxKS5pZiB7CgkJCQkndHJ1ZScKCQkJfSB7CgkJCQlwYXJ0c1syXQoJCQl9CgkJfS5SZWNvcmQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1(
      _collect_2(
        _words_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let _parts = _splitOn_2(_each, "=");
          return _hyphenMinusGreaterThanSign_2(
            _at_2(_parts, 1n),
            _if_3(
              _equalsSign_2(_size_1(_parts), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return "true";
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _at_2(_parts, 2n);
              }, []),
            ),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
]]);
