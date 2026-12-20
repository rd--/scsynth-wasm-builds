/*  Requires: Cache Do Tree  */

_declareType_6(
  "Markdown",
  false,
  "Markdown",
  ["@Object", "@Equal", "@Cache", "@Do"],
  ["source", "cache"],
  "String",
);
_declareMethodList_3(["Markdown"], "Markdown", [[
  ["Tree", "markdownToTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGl0ZW1zID0gW107CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJaXRlbXMuYWRkIShUcmVlKGVhY2gsIFtdKSkKCQl9OwoJCWl0ZW1zLndpdGhJbmRleERvIHsgOmVhY2ggOmluZGV4IHwKCQkJbGV0IHZhbHVlID0gZWFjaC52YWx1ZTsKCQkJewoJCQkJdmFsdWVbJ2lkJ10gPSBGbG9hdChpbmRleCkKCQkJfS5hc3NlcnQ7CgkJCXZhbHVlLmluY2x1ZGVzS2V5KCdwYXJlbnQnKS5pZlRydWUgewoJCQkJbGV0IHBhcmVudElkID0gSW50ZWdlcih2YWx1ZVsncGFyZW50J10pOwoJCQkJaXRlbXNbcGFyZW50SWRdLmFkZENoaWxkKGVhY2gpCgkJCX0KCQl9OwoJCWl0ZW1zLmZpcnN0LmRvIHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlLnJlbW92ZUFsbEtleXMhKFsnaWQnLCAncGFyZW50J10pCgkJfTsKCQlpdGVtcy5maXJzdAoJfQ==",
  function (_self) {
    let _items = [];
    _do_2(_self, function (_each) {
      return _addInPlace_2(_items, _Tree_2(_each, []));
    });
    _withIndexDo_2(_items, function (_each, _index) {
      let _value = _value_1(_each);
      _assert_1(function () {
        return _equalsSign_2(_at_2(_value, "id"), _Float_1(_index));
      });
      return _ifTrue_2(_includesKey_2(_value, "parent"), function () {
        let _parentId = _Integer_1(_at_2(_value, "parent"));
        return _addChild_2(_at_2(_items, _parentId), _each);
      });
    });
    _do_2(_first_1(_items), function (_each) {
      return _removeAllKeysInPlace_2(_value_1(_each), ["id", "parent"]);
    });
    return _first_1(_items);
  },
], [
  ["codeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCShlYWNoWyd0eXBlJ10gPSAnY29kZUJsb2NrJykuaWZUcnVlIHsKCQkJCWxldCBjb2RlQmxvY2sgPSAoY29udGVudHM6IGVhY2hbJ2xpdGVyYWwnXSk7CgkJCQlsZXQgYW5ub3RhdGlvbiA9IGVhY2guaW5jbHVkZXNLZXkoJ2luZm8nKS5pZiB7CgkJCQkJZWFjaFsnaW5mbyddCgkJCQl9IHsKCQkJCQknJwoJCQkJfTsKCQkJCWNvZGVCbG9ja1snaW5mb3JtYXRpb24nXSA6PSBhbm5vdGF0aW9uOwoJCQkJYW5zd2VyLmFkZCEoY29kZUJsb2NrKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = [];
    _do_2(_self, function (_each) {
      return _ifTrue_2(
        _equalsSign_2(_at_2(_each, "type"), "codeBlock"),
        function () {
          let _codeBlock = _Record_1([["contents", _at_2(_each, "literal")]]);
          let _annotation = _if_3(_includesKey_2(_each, "info"), function () {
            return _at_2(_each, "info");
          }, function () {
            return "";
          });
          _putInPlace_3(_codeBlock, "information", _annotation);
          return _addInPlace_2(_answer, _codeBlock);
        },
      );
    });
    return _answer;
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCB3YWxrZXIgPSBfcGFyc2VUcmVlXzEocDEpLndhbGtlcigpOwoJCWxldCBldmVudCA9IG51bGw7CgkJbGV0IGlkID0gMS4wOwoJCWNvbnN0IG5vZGVNYXAgPSBuZXcgTWFwKCk7CgkJd2hpbGUgKChldmVudCA9IHdhbGtlci5uZXh0KCkpKSB7CgkJCWlmIChldmVudC5lbnRlcmluZykgewoJCQkJY29uc3Qgbm9kZSA9IGV2ZW50Lm5vZGU7CgkJCQljb25zdCBpdGVtID0gT2JqZWN0LmNyZWF0ZShudWxsKTsKCQkJCWl0ZW0uaWQgPSBpZDsKCQkJCW5vZGVNYXAuc2V0KG5vZGUsIGlkKQoJCQkJaWQgPSBpZCArIDEuMDsKCQkJCWlmKG5vZGUucGFyZW50KSB7CgkJCQkJaXRlbS5wYXJlbnQgPSBub2RlTWFwLmdldChub2RlLnBhcmVudCk7CgkJCQl9CgkJCQlpdGVtLnR5cGUgPSBub2RlLnR5cGU7CgkJCQlpZihub2RlLmxpdGVyYWwpIHsKCQkJCQlpdGVtLmxpdGVyYWwgPSBub2RlLmxpdGVyYWw7CgkJCQl9CgkJCQlpZihub2RlLnR5cGUgPT09ICdsaW5rJyB8fCBub2RlLnR5cGUgPT09ICdpbWFnZScpIHsKCQkJCQlpdGVtLmRlc3RpbmF0aW9uID0gbm9kZS5kZXN0aW5hdGlvbjsKCQkJCQlpdGVtLnRpdGxlID0gbm9kZS50aXRsZTsKCQkJCX0KCQkJCWlmKG5vZGUudHlwZSA9PT0gJ2NvZGVfYmxvY2snICYmIG5vZGUuaW5mbyAhPT0gbnVsbCAmJiBub2RlLmluZm8gIT09ICcnKSB7CgkJCQkJaXRlbS5pbmZvID0gbm9kZS5pbmZvOwoJCQkJfQoJCQkJaWYobm9kZS50eXBlID09PSAnaGVhZGluZycpIHsKCQkJCQlpdGVtLmxldmVsID0gbm9kZS5sZXZlbDsKCQkJCX0KCQkJCWlmKG5vZGUudHlwZSA9PT0gJ2xpc3QnKSB7CgkJCQkJaXRlbS5saXN0VHlwZSA9IG5vZGUubGlzdFR5cGU7CgkJCQl9CgkJCQlpZihub2RlLnNvdXJjZXBvcykgewoJCQkJCWl0ZW0uc291cmNlUG9zaXRpb24gPSBub2RlLnNvdXJjZXBvczsKCQkJCX0KCQkJCXN3aXRjaChub2RlLnR5cGUpIHsKCQkJCQljYXNlICdjb2RlX2Jsb2NrJzogaXRlbS50eXBlID0gJ2NvZGVCbG9jayc7IGJyZWFrOwoJCQkJCWNhc2UgJ2Jsb2NrX3F1b3RlJzogaXRlbS50eXBlID0gJ2Jsb2NrUXVvdGUnOyBicmVhazsKCQkJCQljYXNlICdlbXBoJzogaXRlbS50eXBlID0gJ2VtcGhhc2lzJzsgYnJlYWs7CgkJCQkJY2FzZSAnaHRtbF9ibG9jayc6IGl0ZW0udHlwZSA9ICdodG1sQmxvY2snOyBicmVhazsKCQkJCQljYXNlICdodG1sX2lubGluZSc6IGl0ZW0udHlwZSA9ICdodG1sSW5saW5lJzsgYnJlYWs7CgkJCQkJY2FzZSAnaXRlbSc6IGl0ZW0udHlwZSA9ICdsaXN0SXRlbSc7IGJyZWFrOwoJCQkJCWNhc2UgJ2xpbmVicmVhayc6IGl0ZW0udHlwZSA9ICdsaW5lQnJlYWsnOyBicmVhazsKCQkJCQljYXNlICdzb2Z0YnJlYWsnOiBpdGVtLnR5cGUgPSAnc29mdEJyZWFrJzsgYnJlYWs7CgkJCQkJY2FzZSAndGhlbWF0aWNfYnJlYWsnOiBpdGVtLnR5cGUgPSAndGhlbWF0aWNCcmVhayc7IGJyZWFrOwoJCQkJfQoJCQkJcDIoaXRlbSk7CgkJCX0KCQl9CgkJPgoJCW5pbAoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const walker = _parseTree_1(p1).walker();
    let event = null;
    let id = 1.0;
    const nodeMap = new Map();
    while ((event = walker.next())) {
      if (event.entering) {
        const node = event.node;
        const item = Object.create(null);
        item.id = id;
        nodeMap.set(node, id);
        id = id + 1.0;
        if (node.parent) {
          item.parent = nodeMap.get(node.parent);
        }
        item.type = node.type;
        if (node.literal) {
          item.literal = node.literal;
        }
        if (node.type === "link" || node.type === "image") {
          item.destination = node.destination;
          item.title = node.title;
        }
        if (
          node.type === "code_block" && node.info !== null && node.info !== ""
        ) {
          item.info = node.info;
        }
        if (node.type === "heading") {
          item.level = node.level;
        }
        if (node.type === "list") {
          item.listType = node.listType;
        }
        if (node.sourcepos) {
          item.sourcePosition = node.sourcepos;
        }
        switch (node.type) {
          case "code_block":
            item.type = "codeBlock";
            break;
          case "block_quote":
            item.type = "blockQuote";
            break;
          case "emph":
            item.type = "emphasis";
            break;
          case "html_block":
            item.type = "htmlBlock";
            break;
          case "html_inline":
            item.type = "htmlInline";
            break;
          case "item":
            item.type = "listItem";
            break;
          case "linebreak":
            item.type = "lineBreak";
            break;
          case "softbreak":
            item.type = "softBreak";
            break;
          case "thematic_break":
            item.type = "thematicBreak";
            break;
        }
        p2(item);
      }
    }
    return null;
  },
], [
  ["elements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2VsZW1lbnRzJykgewoJCQlzZWxmLml0ZW1zCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "elements", function () {
      return _items_1(_self);
    });
  },
], [
  ["htmlString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2h0bWxTdHJpbmcnKSB7CgkJCXNlbGYudW5jaGVja2VkSHRtbFN0cmluZwoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "htmlString", function () {
      return _uncheckedHtmlString_1(_self);
    });
  },
], [
  ["indentedCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBwcmV2aW91cyA9ICcnOwoJCWxldCBpbkJsb2NrID0gZmFsc2U7CgkJbGV0IGJsb2NrID0gW107CgkJc2VsZi5saW5lcy5kbyB7IDpjdXJyZW50IHwKCQkJKGN1cnJlbnQuaXNOb3RFbXB0eSAmIHsKCQkJCWN1cnJlbnQuZmlyc3QuaXNUYWIgJiB7CgkJCQkJcHJldmlvdXMuaXNFbXB0eSAmIHsKCQkJCQkJaW5CbG9jay5ub3QKCQkJCQl9CgkJCQl9CgkJCX0pLmlmVHJ1ZSB7CgkJCQlpbkJsb2NrIDo9IHRydWUKCQkJfTsKCQkJKGN1cnJlbnQuaXNFbXB0eSAmIHsKCQkJCXByZXZpb3VzLmlzTm90RW1wdHkgJiB7CgkJCQkJcHJldmlvdXMuZmlyc3QuaXNUYWIgJiB7CgkJCQkJCWluQmxvY2sKCQkJCQl9CgkJCQl9CgkJCX0pLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShibG9jay5jb3B5KTsKCQkJCWJsb2NrLnJlbW92ZUFsbCE7CgkJCQlpbkJsb2NrIDo9IGZhbHNlCgkJCX07CgkJCWluQmxvY2suaWZUcnVlIHsKCQkJCWJsb2NrLmFkZCEoY3VycmVudCkKCQkJfTsKCQkJcHJldmlvdXMgOj0gY3VycmVudAoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    let _previous = "";
    let _inBlock = false;
    let _block = [];
    _do_2(_lines_1(_self), function (_current) {
      _ifTrue_2(
        _ampersand_2(_isNotEmpty_1(_current), function () {
          return _ampersand_2(_isTab_1(_first_1(_current)), function () {
            return _ampersand_2(_isEmpty_1(_previous), function () {
              return _not_1(_inBlock);
            });
          });
        }),
        function () {
          return _inBlock = true;
        },
      );
      _ifTrue_2(
        _ampersand_2(_isEmpty_1(_current), function () {
          return _ampersand_2(_isNotEmpty_1(_previous), function () {
            return _ampersand_2(_isTab_1(_first_1(_previous)), function () {
              return _inBlock;
            });
          });
        }),
        function () {
          _addInPlace_2(_answer, _copy_1(_block));
          _removeAllInPlace_1(_block);
          return _inBlock = false;
        },
      );
      _ifTrue_2(_inBlock, function () {
        return _addInPlace_2(_block, _current);
      });
      return _previous = _current;
    });
    return _answer;
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc01hcmtkb3duICYgewoJCQlhRnVuY3Rpb24oc2VsZi5zb3VyY2UsIGFuT2JqZWN0LnNvdXJjZSkKCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isMarkdown_1(_anObject), function () {
      return _aFunction_2(_source_1(_self), _source_1(_anObject));
    });
  },
], [
  ["lines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xpbmVzJykgewoJCQlzZWxmLnNvdXJjZS5saW5lcwoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "lines", function () {
      return _lines_1(_source_1(_self));
    });
  },
], [
  ["markdownString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3VyY2UKCX0=",
  function (_self) {
    return _source_1(_self);
  },
], [
  ["parseTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3BhcnNlVHJlZScpIHsKCQkJc2VsZi51bmNoZWNrZWRQYXJzZVRyZWUKCQl9Cgl9",
  function (_self) {
    return _cached_3(_self, "parseTree", function () {
      return _uncheckedParseTree_1(_self);
    });
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJzxNYXJrZG93bj4nCgl9",
  function (_self) {
    return "<Markdown>";
  },
], [
  ["uncheckedHtmlString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1hcmtkb3duKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHcgPSBuZXcgY29tbW9ubWFyay5IdG1sUmVuZGVyZXIoKTsKCQljb25zdCB0ID0gX3BhcnNlVHJlZV8xKHAxKTsKCQlyZXR1cm4gdy5yZW5kZXIodCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    const w = new commonmark.HtmlRenderer();
    const t = _parseTree_1(p1);
    return w.render(t);
  },
], [
  ["uncheckedParseTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IG0gPSBuZXcgY29tbW9ubWFyay5QYXJzZXIoe3NtYXJ0OiB0cnVlfSk7CgkJY29uc3QgcyA9IF9zb3VyY2VfMShwMSk7CgkJcmV0dXJuIG0ucGFyc2Uocyk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    const m = new commonmark.Parser({ smart: true });
    const s = _source_1(p1);
    return m.parse(s);
  },
]]);
_declareMethodList_3(["String"], "Markdown", [[
  ["Markdown"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkTWFya2Rvd24oc2VsZiwgUmVjb3JkKCkpCgl9",
  function (_self) {
    return _uncheckedMarkdown_2(_self, _Record_0());
  },
], [
  ["isCodeFence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZWdpbnNXaXRoKCd+fn4nKSB8IHsKCQkJc2VsZi5iZWdpbnNXaXRoKCdgYGAnKQoJCX0KCX0=",
  function (_self) {
    return _verticalLine_2(_beginsWith_2(_self, "~~~"), function () {
      return _beginsWith_2(_self, "```");
    });
  },
], [
  ["isCodeFence"],
  ["self", "letter"],
  "eyA6c2VsZiA6bGV0dGVyIHwKCQlzZWxmLmJlZ2luc1dpdGgoCgkJCWxldHRlci5yZXBlYXQoM0wpCgkJKQoJfQ==",
  function (_self, _letter) {
    return _beginsWith_2(_self, _repeat_2(_letter, 3n));
  },
], [
  ["markdownToHtml"],
  ["self"],
  "eyA6c2VsZiB8CgkJTWFya2Rvd24oc2VsZikuaHRtbFN0cmluZwoJfQ==",
  function (_self) {
    return _htmlString_1(_Markdown_1(_self));
  },
]]);
