_declareType_6(
  "AsciiString",
  false,
  "AsciiString",
  [
    "@Object",
    "@New",
    "@Store",
    "@Copy",
    "@Equal",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Sequence",
  ],
  ["byteArray"],
  "ByteArray",
);
_declareMethodList_3(["AsciiString"], "AsciiString", [[
  ["AsciiString", "copyAsciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_self);
  }, ["self"]),
], [
  ["ByteArray", "asciiStringToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkuY29weQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_byteArray_1(_self));
  }, ["self"]),
], [
  ["List", "asciiStringToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCXNlbGYud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlhbnN3ZXJbaW5kZXhdIDo9IGVhY2guQ2hhcmFjdGVyCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_size_1(_self), null);
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(_answer, _index, _Character_1(_each));
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["atIfAbsent"],
  ["self", "anInteger", "ifAbsent/0"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDppZkFic2VudC8wIHwKCQlzZWxmLmJ5dGVBcnJheS5hdElmQWJzZW50KAoJCQlhbkludGVnZXIsIGlmQWJzZW50LzAKCQkpLkNoYXJhY3RlcgoJfQ==",
  sl.annotateFunction(function (_self, _anInteger, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _anInteger, _ifAbsent_0",
    ); /* Statements */
    return _Character_1(
      _atIfAbsent_3(_byteArray_1(_self), _anInteger, _ifAbsent_0),
    );
  }, ["self", "anInteger", "ifAbsent/0"]),
], [
  ["codePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkuTGlzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_byteArray_1(_self));
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYnl0ZUFycmF5LmRvIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaC5DaGFyYWN0ZXIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _byteArray_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_Character_1(_each));
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["hexString"],
  ["self"],
  "eyA6c2VsZiB8CgkJQXNjaWlTdHJpbmcoCgkJCXNlbGYuYnl0ZUFycmF5LmJhc2UxNkVuY29kZQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _AsciiString_1(_base16Encode_1(_byteArray_1(_self)));
  }, ["self"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkgOj0gc2VsZi5ieXRlQXJyYXkuY29weQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _byteArrayMutateInPlace_2(_self, _copy_1(_byteArray_1(_self)));
  }, ["self"]),
], [
  ["putInPlace"],
  ["self", "anInteger", "aCharacter"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphQ2hhcmFjdGVyIHwKCQlzZWxmLmJ5dGVBcnJheS5wdXQhKAoJCQlhbkludGVnZXIsCgkJCWFDaGFyYWN0ZXIuY29kZVBvaW50CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger, _aCharacter) {
    /* Statements */
    return _putInPlace_3(
      _byteArray_1(_self),
      _anInteger,
      _codePoint_1(_aCharacter),
    );
  }, ["self", "anInteger", "aCharacter"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_byteArray_1(_self));
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl6ZXJvQXNjaWlTdHJpbmcvMQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _zeroAsciiString_1;
  }, ["unused"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0FzY2lpU3RyaW5nKCUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYuYnl0ZUFycmF5LmFzY2lpU3RyaW5nLnN0b3JlU3RyaW5nCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("AsciiString(%)", [
      _storeString_1(_asciiString_1(_byteArray_1(_self))),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "AsciiString", [[
  ["zeroAsciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQXNjaWlTdHJpbmcoCgkJCUJ5dGVBcnJheShzZWxmLCAwTCkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedAsciiString_1(_ByteArray_2(_self, 0n));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "AsciiString", [[
  ["AsciiString", "stringToAsciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQXNjaWlTdHJpbmcoCgkJCXNlbGYuYXNjaWlCeXRlQXJyYXkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedAsciiString_1(_asciiByteArray_1(_self));
  }, ["self"]),
]]);
