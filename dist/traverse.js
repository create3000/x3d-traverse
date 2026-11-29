(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["traverse"] = factory();
	else
		root["traverse"] = factory();
})(self, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		if(Array.isArray(definition)) {
/******/ 			var i = 0;
/******/ 			while(i < definition.length) {
/******/ 				var key = definition[i++];
/******/ 				var binding = definition[i++];
/******/ 				var descriptor = binding ? { enumerable: true, get: binding } : { enumerable: true, value: definition[i++] };
/******/ 				if(!__webpack_require__.o(exports, key)) Object.defineProperty(exports, key, descriptor);
/******/ 			}
/******/ 		} else {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
const X3D = window [Symbol .for ("X_ITE.X3D")];

// class Traverse

let flags = 1;

class Traverse
{
   static NONE                          = 0;
   static EXTERNPROTO_DECLARATIONS      = flags;
   static PROTO_DECLARATIONS            = flags <<= 1;
   static ROOT_NODES                    = flags <<= 1;
   static IMPORTED_NODES                = flags <<= 1;
   static IMPORTED_NODE_INSTANCES       = flags <<= 1;
   static EXTERNPROTO_DECLARATION_SCENE = flags <<= 1;
   static PROTO_DECLARATION_BODY        = flags <<= 1;
   static PROTOTYPE_INSTANCES           = flags <<= 1;
   static INLINE_SCENE                  = flags <<= 1;
   static INLINE_GEOMETRY_SCENE         = flags <<= 1;
   static VISIBLE_NODES                 = flags <<= 1;
   static CLONED_NODES                  = flags <<= 1;

   static traverse (object, flags = this .NONE)
   {
      const seen = new Set ();

      switch (true)
      {
         case object instanceof X3D .X3DExecutionContext:
            return this .#traverseScene (object, flags, seen);
         case object instanceof X3D .NamedNodesArray:
         case object instanceof X3D .ExternProtoDeclarationArray:
         case object instanceof X3D .ProtoDeclarationArray:
         case object instanceof X3D .MFNode:
         case Array .isArray (object):
            return this .#traverseNodes (object, flags, seen);
         case object instanceof X3D .SFNode:
            return this .#traverseNode (object .getValue (), flags, seen);
         case object instanceof X3D .X3DBaseNode:
            return this .#traverseNode (object, flags, seen);
      }
   }

   static *#traverseScene (executionContext, flags, seen)
   {
      if (!executionContext)
         return;

      if (flags & Traverse .EXTERNPROTO_DECLARATIONS)
      {
         for (const externproto of executionContext .externprotos)
            yield* this .#traverseNode (externproto, flags, seen);
      }

      if (flags & Traverse .PROTO_DECLARATIONS)
      {
         for (const proto of executionContext .protos)
            yield* this .#traverseNode (proto, flags, seen);
      }

      if (flags & Traverse .ROOT_NODES)
      {
         yield* this .#traverseNodes (executionContext .rootNodes, flags, seen);
      }

      yield executionContext;
   }

   static *#traverseNodes (nodes, flags, seen)
   {
      for (const node of nodes)
      {
         yield* this .#traverseNode (node instanceof X3D .SFNode ? node .getValue () : node, flags, seen);
      }
   }

   static *#traverseNode (node, flags, seen)
   {
      if (!node)
         return;

      if (seen .has (node))
         return;

      seen .add (node);

      if (!(node instanceof X3D .X3DImportedNodeInstance) || flags & this .IMPORTED_NODE_INSTANCES)
      {
         if (flags & this .VISIBLE_NODES)
         {
            yield* this .#traverseFields (this .getVisibleFields (node), flags, seen);
         }
         else
         {
            yield* this .#traverseFields (node .getUserDefinedFields (), flags, seen);
            yield* this .#traverseFields (node .getPredefinedFields (),  flags, seen);
         }
      }

      switch (node .getType () .at (-1))
      {
         case X3D .X3DConstants .X3DExternProtoDeclaration:
         {
            if (flags & this .EXTERNPROTO_DECLARATION_SCENE)
            {
               yield* this .#traverseScene (node .getInternalScene (), flags, seen);
            }

            break;
         }
         case X3D .X3DConstants .X3DProtoDeclaration:
         {
            if (flags & Traverse .PROTO_DECLARATION_BODY)
            {
               yield* this .#traverseScene (node .getBody (), flags, seen);
            }

            break;
         }
         case X3D .X3DConstants .X3DPrototypeInstance:
         {
            if (flags & Traverse .PROTOTYPE_INSTANCES)
            {
               yield* this .#traverseScene (node .getBody (), flags, seen);
            }

            break;
         }
         case X3D .X3DConstants .Inline:
         {
            if (flags & this .INLINE_SCENE)
            {
               yield* this .#traverseScene (node .getInternalScene (), flags, seen);
            }

            break;
         }
         case X3D .X3DConstants .InlineGeometry:
         {
            if (flags & this .INLINE_GEOMETRY_SCENE)
            {
               yield* this .#traverseScene (node .getInternalScene (), flags, seen);
            }

            break;
         }
      }

      yield node instanceof X3D .X3DNode
         ? X3D .SFNodeCache .get (node)
         : node;

      if (flags & this .CLONED_NODES)
         seen .delete (node);
   }

   static *#traverseFields (fields, flags, seen)
   {
      for (const field of fields)
      {
         switch (field .getType ())
         {
            case X3D .X3DConstants .SFNode:
            {
               if (!field .isInitializable ())
                  continue;

               yield* this .#traverseNode (field .getValue (), flags, seen);
               break;
            }
            case X3D .X3DConstants .MFNode:
            {
               if (!field .isInitializable ())
                  continue;

               yield* this .#traverseNodes (field, flags, seen);
               break;
            }
         }
      }
   }

   static find (parent, object, flags = this .NONE)
   {
      const
         hierarchy = [ ],
         seen      = new Set ();

      const objects = new Set ((Array .isArray (object) ? object : [object]) .map (object =>
      {
         if (object instanceof X3D .SFNode)
         {
            if (object === X3D .SFNodeCache .get (object .getValue ()))
               return object .getValue () .valueOf ();
         }

         return object;
      }));

      switch (true)
      {
         case object instanceof X3D .X3DExecutionContext:
            return this .#findInScene (parent, objects, flags, hierarchy, seen);
         case object instanceof X3D .MFNode:
         case object instanceof X3D .SFNode:
            return this .#findInFields ([parent], objects, flags, hierarchy, seen);
         case object instanceof X3D .X3DBaseNode:
            return this .#findInNode (parent, objects, flags, hierarchy, seen);
      }
   }

   static *#findInScene (executionContext, objects, flags, hierarchy, seen)
   {
      if (!executionContext)
         return;

      hierarchy .push (executionContext);

      if (objects .has (executionContext))
      {
         yield hierarchy .slice ();
      }
      else
      {
         if (flags & this .EXTERNPROTO_DECLARATIONS)
         {
            const externprotos = executionContext .getExternProtoDeclarations ();

            hierarchy .push ("externprotos");

            for (const [i, externproto] of externprotos .entries ())
            {
               hierarchy .push (i);

               yield* this .#findInNode (externproto, objects, flags, hierarchy, seen);

               hierarchy .pop ();
            }

            hierarchy .pop ();
         }

         if (flags & this .PROTO_DECLARATIONS)
         {
            const prototypes = executionContext .getProtoDeclarations ();

            hierarchy .push ("protos");

            for (const [i, prototype] of prototypes .entries ())
            {
               hierarchy .push (i);

               yield* this .#findInNode (prototype, objects, flags, hierarchy, seen);

               hierarchy .pop ();
            }

            hierarchy .pop ();
         }

         if (flags & this .ROOT_NODES)
         {
            const rootNodes = executionContext .getRootNodes ();

            hierarchy .push ("rootNodes");

            for (const [i, rootNode] of rootNodes .entries ())
            {
               hierarchy .push (i);

               yield* this .#findInNode (rootNode ?.getValue (), objects, flags, hierarchy, seen);

               hierarchy .pop ();
            }

            hierarchy .pop ();
         }

         if (flags & this .IMPORTED_NODES)
         {
            hierarchy .push ("importedNodes");

            for (const [i, importedNode] of executionContext .getImportedNodes () .entries ())
            {
               hierarchy .push (i);
               hierarchy .push (importedNode);

               if (objects .has (importedNode))
               {
                  yield hierarchy .slice ();
               }
               else
               {
                  try
                  {
                     const exportedNode = importedNode .getExportedNode ();

                     yield* this .#findInNode (exportedNode, objects, flags, hierarchy, seen);
                  }
                  catch
                  {
                     //console .log (error .message)
                  }
               }

               hierarchy .pop ();
               hierarchy .pop ();
            }

            hierarchy .pop ();
         }
      }

      hierarchy .pop ();
   }

   static *#findInNode (node, objects, flags, hierarchy, seen)
   {
      if (!node)
         return;

      if (seen .has (node))
         return;

      seen .add (node);
      hierarchy .push (node instanceof X3D .X3DNode ? X3D .SFNodeCache .get (node) : node);

      if (objects .has (node .valueOf ()))
      {
         yield hierarchy .slice ();
      }
      else
      {
         if (!(node instanceof X3D .X3DExternProtoDeclaration))
         {
            if (!(node instanceof X3D .X3DImportedNodeInstance) || flags & this .IMPORTED_NODE_INSTANCES)
            {
               if (flags & this .VISIBLE_NODES)
               {
                  yield* this .#findInFields (this .getVisibleFields (node), objects, flags, hierarchy, seen);
               }
               else
               {
                  yield* this .#findInFields (node .getUserDefinedFields (), objects, flags, hierarchy, seen);
                  yield* this .#findInFields (node .getPredefinedFields (),  objects, flags, hierarchy, seen);
               }
            }
         }

         switch (node .getType () .at (-1))
         {
            case X3D .X3DConstants .X3DExternProtoDeclaration:
            {
               if (flags & this .EXTERNPROTO_DECLARATION_SCENE)
                  yield* this .#findInScene (node .getInternalScene (), objects, flags, hierarchy, seen);

               break;
            }
            case X3D .X3DConstants .X3DProtoDeclaration:
            {
               if (flags & this .PROTO_DECLARATION_BODY)
                  yield* this .#findInScene (node .getBody (), objects, flags, hierarchy, seen);

               break;
            }
            case X3D .X3DConstants .X3DPrototypeInstance:
            {
               if (flags & this .PROTOTYPE_INSTANCES)
                  yield* this .#findInScene (node .getBody (), objects, flags, hierarchy, seen);

               break;
            }
            case X3D .X3DConstants .Inline:
            {
               if (flags & this .INLINE_SCENE)
                  yield* this .#findInScene (node .getInternalScene (), objects, flags, hierarchy, seen);

               break;
            }
            case X3D .X3DConstants .InlineGeometry:
            {
               if (flags & this .INLINE_GEOMETRY_SCENE)
                  yield* this .#findInScene (node .getInternalScene (), objects, flags, hierarchy, seen);

               break;
            }
         }
      }

      hierarchy .pop ();

      if (flags & this .CLONED_NODES)
         seen .delete (node);
   }

   static *#findInFields (fields, objects, flags, hierarchy, seen)
   {
      for (const field of fields)
      {
         switch (field .getType ())
         {
            case X3D .X3DConstants .SFNode:
            {
               if (!field .isInitializable ())
                  continue;

               hierarchy .push (field .getName ());

               if (objects .has (field))
               {
                  yield hierarchy .slice ();
               }
               else
               {
                  yield* this .#findInNode (field .getValue (), objects, flags, hierarchy, seen);
               }

               hierarchy .pop ();
               break;
            }
            case X3D .X3DConstants .MFNode:
            {
               if (!field .isInitializable ())
                  continue;

               hierarchy .push (field .getName ());

               if (objects .has (field))
               {
                  yield hierarchy .slice ();
               }
               else
               {
                  for (const [i, node] of field .entries ())
                  {
                     hierarchy .push (i);

                     yield* this .#findInNode (node ?.getValue (), objects, flags, hierarchy, seen);

                     hierarchy .pop ();
                  }
               }

               hierarchy .pop ();
               break;
            }
            default:
               break;
         }
      }
   }

   static getVisibleFields (node)
   {
      const
         fields = [ ],
         type   = node .getType ();

      for (let t = type .length - 1; t >= 0; -- t)
      {
         switch (type [t])
         {
            case X3D .X3DConstants .LayerSet:
               fields .push (node ._layers);
               break;
            case X3D .X3DConstants .GeoLOD:
            case X3D .X3DConstants .Layer:
            case X3D .X3DConstants .StaticGroup:
            case X3D .X3DConstants .X3DGroupingNode:
               fields .push (node ._children);
               break;
            case X3D .X3DConstants .HAnimHumanoid:
               fields .push (node ._skeleton, node ._skin);
               break;
            case X3D .X3DConstants .CollidableOffset:
               fields .push (node ._collidable);
               break;
            case X3D .X3DConstants .CollidableShape:
            case X3D .X3DConstants .CADFace:
               fields .push (node ._shape);
               break;
            default:
               continue;
         }

         break;
      }

      return fields;
   }
}

// Add traverse to classes.

X3D .X3DExecutionContext .prototype .traverse = function (flags = Traverse .ROOT_NODES)
{
   return Traverse .traverse (this, flags);
};

X3D .X3DExternProtoDeclaration .prototype .traverse = function (flags)
{
   return Traverse .traverse (this, flags);
};

X3D .X3DProtoDeclaration .prototype .traverse = function (flags)
{
   return Traverse .traverse (this, flags);
};

X3D .NamedNodesArray .prototype .traverse = function (flags)
{
   return Traverse .traverse (this, flags);
};

X3D .ExternProtoDeclarationArray .prototype .traverse = function (flags)
{
   return Traverse .traverse (this, flags);
};

X3D .ProtoDeclarationArray .prototype .traverse = function (flags)
{
   return Traverse .traverse (this, flags);
};

X3D .SFNode .prototype .traverse = function (flags)
{
   return Traverse .traverse (this, flags);
};

X3D .MFNode .prototype .traverse = function (flags)
{
   return Traverse .traverse (this, flags);
};

// Add find to classes.

X3D .X3DExecutionContext .prototype .find = function (objects, flags = Traverse .ROOT_NODES)
{
   return Traverse .find (this, objects, flags);
};

X3D .SFNode .prototype .find = function (objects, flags)
{
   return Traverse .find (this, objects, flags);
};

X3D .X3DBaseNode .prototype .find = function (objects, flags)
{
   return Traverse .find (this, objects, flags);
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Traverse);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "default", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_exports__ = __webpack_exports__["default"];
/******/ 	return __webpack_exports__;
/******/ })()
;
});