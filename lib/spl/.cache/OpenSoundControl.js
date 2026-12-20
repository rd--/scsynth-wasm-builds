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
  function (_self) {
    return _self;
  },
], [
  ["encodeRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQl0eXBlOiBzZWxmLnR5cGVMZXR0ZXIsCgkJCXZhbHVlOiBzZWxmLnZhbHVlCgkJKQoJfQ==",
  function (_self) {
    return _Record_1([["type", _typeLetter_1(_self)], [
      "value",
      _value_1(_self),
    ]]);
  },
]]);
_declareMethodList_3(["ByteArray"], "OpenSoundControl", [[
  ["OscParameter", "byteArrayToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJT3NjUGFyYW1ldGVyKCdiJywgc2VsZikKCX0=",
  function (_self) {
    return _OscParameter_2("b", _self);
  },
]]);
_declareMethodList_3(["Float"], "OpenSoundControl", [[
  ["OscParameter", "floatToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJT3NjUGFyYW1ldGVyKCdmJywgc2VsZikKCX0=",
  function (_self) {
    return _OscParameter_2("f", _self);
  },
]]);
_declareMethodList_3(["Integer"], "OpenSoundControl", [[
  ["OscParameter", "integerToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJT3NjUGFyYW1ldGVyKCdpJywgU21hbGxJbnRlZ2VyKHNlbGYpKQoJfQ==",
  function (_self) {
    return _OscParameter_2("i", _SmallInteger_1(_self));
  },
]]);
_declareMethodList_3(["String"], "OpenSoundControl", [[
  ["OscParameter", "stringToOscParameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJT3NjUGFyYW1ldGVyKCdzJywgc2VsZikKCX0=",
  function (_self) {
    return _OscParameter_2("s", _self);
  },
], [
  ["OscParameter"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY2FzZU9mKAoJCQlbCgkJCQknYicgLT4gewoJCQkJCXVuY2hlY2tlZE9zY1BhcmFtZXRlcihzZWxmLCBCeXRlQXJyYXkoYW5PYmplY3QpKQoJCQkJfSwKCQkJCSdmJyAtPiB7CgkJCQkJdW5jaGVja2VkT3NjUGFyYW1ldGVyKHNlbGYsIEZsb2F0KGFuT2JqZWN0KSkKCQkJCX0sCgkJCQknaScgLT4gewoJCQkJCXVuY2hlY2tlZE9zY1BhcmFtZXRlcihzZWxmLCBTbWFsbEludGVnZXIoYW5PYmplY3QpKQoJCQkJfSwKCQkJCSdzJyAtPiB7CgkJCQkJdW5jaGVja2VkT3NjUGFyYW1ldGVyKHNlbGYsIFN0cmluZyhhbk9iamVjdCkpCgkJCQl9CgkJCV0KCQkpCgl9",
  function (_self, _anObject) {
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2("b", function () {
        return _uncheckedOscParameter_2(_self, _ByteArray_1(_anObject));
      }),
      _hyphenMinusGreaterThanSign_2("f", function () {
        return _uncheckedOscParameter_2(_self, _Float_1(_anObject));
      }),
      _hyphenMinusGreaterThanSign_2("i", function () {
        return _uncheckedOscParameter_2(_self, _SmallInteger_1(_anObject));
      }),
      _hyphenMinusGreaterThanSign_2("s", function () {
        return _uncheckedOscParameter_2(_self, _String_1(_anObject));
      }),
    ]);
  },
]]);
_declareType_6("OscMessage", false, "OpenSoundControl", ["@Object", "@Store"], [
  "address",
  "parameterList",
], "String");
_declareMethodList_3(["OscMessage"], "OpenSoundControl", [[
  ["encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbmNvZGVSZWNvcmQuYmFzaWNFbmNvZGVPc2NNZXNzYWdlCgl9",
  function (_self) {
    return _basicEncodeOscMessage_1(_encodeRecord_1(_self));
  },
], [
  ["encodeRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQlhZGRyZXNzOiBzZWxmLmFkZHJlc3MsCgkJCWFyZ3M6IHNlbGYucGFyYW1ldGVyTGlzdC5jb2xsZWN0KGVuY29kZVJlY29yZC8xKQoJCSkKCX0=",
  function (_self) {
    return _Record_1([["address", _address_1(_self)], [
      "args",
      _collect_2(_parameterList_1(_self), _encodeRecord_1),
    ]]);
  },
]]);
_declareMethodList_3(["String"], "OpenSoundControl", [[
  ["OscMessage"],
  ["self", "parameterList"],
  "eyA6c2VsZiA6cGFyYW1ldGVyTGlzdCB8CgkJdW5jaGVja2VkT3NjTWVzc2FnZSgKCQkJc2VsZiwKCQkJcGFyYW1ldGVyTGlzdC5jb2xsZWN0KAoJCQkJT3NjUGFyYW1ldGVyLzEKCQkJKQoJCSkKCX0=",
  function (_self, _parameterList) {
    return _uncheckedOscMessage_2(
      _self,
      _collect_2(_parameterList, _OscParameter_1),
    );
  },
]]);
_declareType_6("OscBundle", false, "OpenSoundControl", ["@Object", "@Store"], [
  "time",
  "messageList",
], "Float");
_declareMethodList_3(["OscBundle"], "OpenSoundControl", [[
  ["encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbmNvZGVSZWNvcmQuYmFzaWNFbmNvZGVPc2NCdW5kbGUKCX0=",
  function (_self) {
    return _basicEncodeOscBundle_1(_encodeRecord_1(_self));
  },
], [
  ["encodeRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQl0aW1lVGFnOiAobmF0aXZlOiBzZWxmLnRpbWUgKiAxMDAwKSwKCQkJcGFja2V0czogc2VsZi5tZXNzYWdlTGlzdC5jb2xsZWN0KGVuY29kZVJlY29yZC8xKQoJCSkKCX0=",
  function (_self) {
    return _Record_1([[
      "timeTag",
      _Record_1([["native", _asterisk_2(_time_1(_self), 1000n)]]),
    ], ["packets", _collect_2(_messageList_1(_self), _encodeRecord_1)]]);
  },
]]);
_declareMethodList_3(["Float"], "OpenSoundControl", [[
  ["OscBundle"],
  ["self", "messageList"],
  "eyA6c2VsZiA6bWVzc2FnZUxpc3QgfAoJCXVuY2hlY2tlZE9zY0J1bmRsZShzZWxmLCBtZXNzYWdlTGlzdCkKCX0=",
  function (_self, _messageList) {
    return _uncheckedOscBundle_2(_self, _messageList);
  },
]]);
_declareMethodList_3(["Record"], "OpenSoundControl", [[
  ["basicEncodeOscBundle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gb3NjLndyaXRlQnVuZGxlKF9zZWxmLCB7IG1ldGFkYXRhOiB0cnVlIH0pOwoJCT4KCX0=",
  function (_self) {
    return osc.writeBundle(_self, { metadata: true });
  },
], [
  ["basicEncodeOscMessage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gb3NjLndyaXRlTWVzc2FnZShfc2VsZiwgeyBtZXRhZGF0YTogdHJ1ZSB9KTsKCQk+Cgl9",
  function (_self) {
    return osc.writeMessage(_self, { metadata: true });
  },
]]);
