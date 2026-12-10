/*  Requires: ByteArray  */

_declareType_6(
  "OscParameter",
  false,
  "OpenSoundControl",
  ["@Object", "@Store"],
  ["typeLetter", "value"],
  "String",
);
_declareMethodList_3(["OscParameter"], "OpenSoundControl", [[
  ["OscParameter", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["encodeRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQl0eXBlOiBzZWxmLnR5cGVMZXR0ZXIsCgkJCXZhbHVlOiBzZWxmLnZhbHVlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["type", _typeLetter_1(_self)], [
      "value",
      _value_1(_self),
    ]]);
  }, ["self"]),
]]);
_declareMethodList_3(["ByteArray"], "OpenSoundControl", [[
  ["OscParameter", "byteArrayToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJT3NjUGFyYW1ldGVyKCdiJywgc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("b", _self);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "OpenSoundControl", [[
  ["OscParameter", "floatToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCU9zY1BhcmFtZXRlcignaScsIHNlbGYpCgkJfSB7CgkJCU9zY1BhcmFtZXRlcignZicsIHNlbGYpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _OscParameter_2("i", _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _OscParameter_2("f", _self);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer"], "OpenSoundControl", [[
  ["OscParameter", "integerToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJT3NjUGFyYW1ldGVyKCdpJywgU21hbGxJbnRlZ2VyKHNlbGYpKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("i", _SmallInteger_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "OpenSoundControl", [[
  ["OscParameter", "stringToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJT3NjUGFyYW1ldGVyKCdzJywgc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OscParameter_2("s", _self);
  }, ["self"]),
], [
  ["OscParameter"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXVuY2hlY2tlZE9zY1BhcmFtZXRlcihzZWxmLCBhbk9iamVjdCkKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _uncheckedOscParameter_2(_self, _anObject);
  }, ["self", "anObject"]),
]]);
_declareType_6("OscMessage", false, "OpenSoundControl", ["@Object", "@Store"], [
  "address",
  "parameterList",
], "String");
_declareMethodList_3(["OscMessage"], "OpenSoundControl", [[
  ["encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbmNvZGVSZWNvcmQuYmFzaWNFbmNvZGVPc2NNZXNzYWdlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _basicEncodeOscMessage_1(_encodeRecord_1(_self));
  }, ["self"]),
], [
  ["encodeRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQlhZGRyZXNzOiBzZWxmLmFkZHJlc3MsCgkJCWFyZ3M6IHNlbGYucGFyYW1ldGVyTGlzdC5jb2xsZWN0KGVuY29kZVJlY29yZC8xKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["address", _address_1(_self)], [
      "args",
      _collect_2(_parameterList_1(_self), _encodeRecord_1),
    ]]);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "OpenSoundControl", [[
  ["OscMessage"],
  ["self", "parameterList"],
  "eyA6c2VsZiA6cGFyYW1ldGVyTGlzdCB8CgkJdW5jaGVja2VkT3NjTWVzc2FnZSgKCQkJc2VsZiwKCQkJcGFyYW1ldGVyTGlzdC5jb2xsZWN0KAoJCQkJT3NjUGFyYW1ldGVyLzEKCQkJKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _parameterList) {
    /* Statements */
    return _uncheckedOscMessage_2(
      _self,
      _collect_2(_parameterList, _OscParameter_1),
    );
  }, ["self", "parameterList"]),
]]);
_declareType_6("OscBundle", false, "OpenSoundControl", ["@Object", "@Store"], [
  "time",
  "messageList",
], "Float");
_declareMethodList_3(["OscBundle"], "OpenSoundControl", [[
  ["encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbmNvZGVSZWNvcmQuYmFzaWNFbmNvZGVPc2NCdW5kbGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _basicEncodeOscBundle_1(_encodeRecord_1(_self));
  }, ["self"]),
], [
  ["encodeRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQl0aW1lVGFnOiAobmF0aXZlOiBzZWxmLnRpbWUgKiAxMDAwKSwKCQkJcGFja2V0czogc2VsZi5tZXNzYWdlTGlzdC5jb2xsZWN0KGVuY29kZVJlY29yZC8xKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([[
      "timeTag",
      _Record_1([["native", _asterisk_2(_time_1(_self), 1000n)]]),
    ], ["packets", _collect_2(_messageList_1(_self), _encodeRecord_1)]]);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "OpenSoundControl", [[
  ["OscBundle"],
  ["self", "messageList"],
  "eyA6c2VsZiA6bWVzc2FnZUxpc3QgfAoJCXVuY2hlY2tlZE9zY0J1bmRsZShzZWxmLCBtZXNzYWdlTGlzdCkKCX0=",
  sl.annotateFunction(function (_self, _messageList) {
    /* Statements */
    return _uncheckedOscBundle_2(_self, _messageList);
  }, ["self", "messageList"]),
]]);
_declareMethodList_3(["Record"], "OpenSoundControl", [[
  ["basicEncodeOscBundle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gb3NjLndyaXRlQnVuZGxlKF9zZWxmLCB7IG1ldGFkYXRhOiB0cnVlIH0pOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return osc.writeBundle(_self, { metadata: true });
  }, ["self"]),
], [
  ["basicEncodeOscMessage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gb3NjLndyaXRlTWVzc2FnZShfc2VsZiwgeyBtZXRhZGF0YTogdHJ1ZSB9KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return osc.writeMessage(_self, { metadata: true });
  }, ["self"]),
]]);
