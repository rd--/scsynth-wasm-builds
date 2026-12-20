_declareMethodList_3(["String"], "TextElement", [[
  ["TextButton"],
  ["self", "attributeDictionary"],
  "eyA6c2VsZiA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJbGV0IGJ1dHRvbiA9ICdidXR0b24nLmNyZWF0ZUVsZW1lbnQoYXR0cmlidXRlRGljdGlvbmFyeSk7CgkJYnV0dG9uLmlubmVyVGV4dCA6PSBzZWxmOwoJCWJ1dHRvbgoJfQ==",
  function (_self, _attributeDictionary) {
    let _button = _createElement_2("button", _attributeDictionary);
    _innerTextMutateInPlace_2(_button, _self);
    return _button;
  },
], [
  ["TextInput"],
  ["self", "attributeDictionary"],
  "eyA6c2VsZiA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJbGV0IGlucHV0ID0gJ2lucHV0Jy5jcmVhdGVFbGVtZW50KGF0dHJpYnV0ZURpY3Rpb25hcnkpOwoJCWlucHV0LnNldEF0dHJpYnV0ZXMoKAoJCQl0eXBlOiAndGV4dCcsCgkJCXZhbHVlOiBzZWxmCgkJKSk7CgkJaW5wdXQKCX0=",
  function (_self, _attributeDictionary) {
    let _input = _createElement_2("input", _attributeDictionary);
    _setAttributes_2(_input, _Record_1([["type", "text"], ["value", _self]]));
    return _input;
  },
], [
  ["TextListItem"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3RJdGVtID0gJ2xpJy5jcmVhdGVFbGVtZW50OwoJCWxpc3RJdGVtLnRleHRDb250ZW50IDo9IHNlbGY7CgkJbGlzdEl0ZW0KCX0=",
  function (_self) {
    let _listItem = _createElement_1("li");
    _textContentMutateInPlace_2(_listItem, _self);
    return _listItem;
  },
], [
  ["TextOption"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGV4dE9wdGlvbihzZWxmLCBzZWxmKQoJfQ==",
  function (_self) {
    return _TextOption_2(_self, _self);
  },
], [
  ["TextOption"],
  ["self", "value"],
  "eyA6c2VsZiA6dmFsdWUgfAoJCWxldCBvcHRpb24gPSAnb3B0aW9uJy5jcmVhdGVFbGVtZW50OwoJCW9wdGlvbi50ZXh0IDo9IHNlbGYuaXNFbXB0eS5pZiB7CgkJCScqVW5zcGVjaWZpZWQqJwoJCX0gewoJCQlzZWxmCgkJfTsKCQlvcHRpb24udmFsdWUgOj0gdmFsdWU7CgkJb3B0aW9uCgl9",
  function (_self, _value) {
    let _option = _createElement_1("option");
    _textMutateInPlace_2(
      _option,
      _if_3(_isEmpty_1(_self), function () {
        return "*Unspecified*";
      }, function () {
        return _self;
      }),
    );
    _valueMutateInPlace_2(_option, _value);
    return _option;
  },
], [
  ["TextParagraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSAncCcuY3JlYXRlRWxlbWVudDsKCQlwLnRleHRDb250ZW50IDo9IHNlbGY7CgkJcAoJfQ==",
  function (_self) {
    let _p = _createElement_1("p");
    _textContentMutateInPlace_2(_p, _self);
    return _p;
  },
], [
  ["TextSpan"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNwYW4gPSAnc3BhbicuY3JlYXRlRWxlbWVudDsKCQlzcGFuLnRleHRDb250ZW50IDo9IHNlbGY7CgkJc3BhbgoJfQ==",
  function (_self) {
    let _span = _createElement_1("span");
    _textContentMutateInPlace_2(_span, _self);
    return _span;
  },
]]);
