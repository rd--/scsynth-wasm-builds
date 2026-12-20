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
  function (_self) {
    return _copy_1(_self);
  },
], [
  ["ByteArray", "asciiStringToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkuY29weQoJfQ==",
  function (_self) {
    return _copy_1(_byteArray_1(_self));
  },
], [
  ["List", "asciiStringToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCXNlbGYud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlhbnN3ZXJbaW5kZXhdIDo9IGVhY2guQ2hhcmFjdGVyCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _List_2(_size_1(_self), null);
    _withIndexDo_2(_self, function (_each, _index) {
      return _putInPlace_3(_answer, _index, _Character_1(_each));
    });
    return _answer;
  },
], [
  ["atIfAbsent"],
  ["self", "anInteger", "ifAbsent/0"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDppZkFic2VudC8wIHwKCQlzZWxmLmJ5dGVBcnJheS5hdElmQWJzZW50KAoJCQlhbkludGVnZXIsIGlmQWJzZW50LzAKCQkpLkNoYXJhY3RlcgoJfQ==",
  function (_self, _anInteger, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _anInteger, _ifAbsent_0",
    );

    return _Character_1(
      _atIfAbsent_3(_byteArray_1(_self), _anInteger, _ifAbsent_0),
    );
  },
], [
  ["codePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkuTGlzdAoJfQ==",
  function (_self) {
    return _List_1(_byteArray_1(_self));
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYnl0ZUFycmF5LmRvIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaC5DaGFyYWN0ZXIpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_byteArray_1(_self), function (_each) {
      return _aFunction_1(_Character_1(_each));
    });
  },
], [
  ["hexString"],
  ["self"],
  "eyA6c2VsZiB8CgkJQXNjaWlTdHJpbmcoCgkJCXNlbGYuYnl0ZUFycmF5LmJhc2UxNkVuY29kZQoJCSkKCX0=",
  function (_self) {
    return _AsciiString_1(_base16Encode_1(_byteArray_1(_self)));
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkgOj0gc2VsZi5ieXRlQXJyYXkuY29weQoJfQ==",
  function (_self) {
    return _byteArrayMutateInPlace_2(_self, _copy_1(_byteArray_1(_self)));
  },
], [
  ["putInPlace"],
  ["self", "anInteger", "aCharacter"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphQ2hhcmFjdGVyIHwKCQlzZWxmLmJ5dGVBcnJheS5wdXQhKAoJCQlhbkludGVnZXIsCgkJCWFDaGFyYWN0ZXIuY29kZVBvaW50CgkJKQoJfQ==",
  function (_self, _anInteger, _aCharacter) {
    return _putInPlace_3(
      _byteArray_1(_self),
      _anInteger,
      _codePoint_1(_aCharacter),
    );
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlQXJyYXkuc2l6ZQoJfQ==",
  function (_self) {
    return _size_1(_byteArray_1(_self));
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl6ZXJvQXNjaWlTdHJpbmcvMQoJfQ==",
  function (_unused) {
    return _zeroAsciiString_1;
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0FzY2lpU3RyaW5nKCUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYuYnl0ZUFycmF5LmFzY2lpU3RyaW5nLnN0b3JlU3RyaW5nCgkJCV0KCQkpCgl9",
  function (_self) {
    return _format_2("AsciiString(%)", [
      _storeString_1(_asciiString_1(_byteArray_1(_self))),
    ]);
  },
]]);
_declareMethodList_3(["Integer"], "AsciiString", [[
  ["zeroAsciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQXNjaWlTdHJpbmcoCgkJCUJ5dGVBcnJheShzZWxmLCAwTCkKCQkpCgl9",
  function (_self) {
    return _uncheckedAsciiString_1(_ByteArray_2(_self, 0n));
  },
]]);
_declareMethodList_3(["String"], "AsciiString", [[
  ["AsciiString", "stringToAsciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQXNjaWlTdHJpbmcoCgkJCXNlbGYuYXNjaWlCeXRlQXJyYXkKCQkpCgl9",
  function (_self) {
    return _uncheckedAsciiString_1(_asciiByteArray_1(_self));
  },
]]);
