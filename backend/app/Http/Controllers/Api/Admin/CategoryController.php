<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    // List
    public function index()
    {
        return response()->json(
            Category::latest()->get()
        );
    }

    // Create
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:categories,name',
        ]);

        $category = Category::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
        ]);

        return response()->json([
            'message' => 'Category created',
            'data' => $category,
        ]);
    }

    // Show
    public function show(string $id)
    {
        return response()->json(
            Category::findOrFail($id)
        );
    }

    // Update
    public function update(
        Request $request,
        string $id
    ) {

        $category = Category::findOrFail($id);

        $request->validate([
            'name' =>
                'required|unique:categories,name,' .
                $category->id,
        ]);

        $category->update([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
        ]);

        return response()->json([
            'message' => 'Category updated',
            'data' => $category,
        ]);
    }

    // Delete
    public function destroy(string $id)
    {
        Category::findOrFail($id)->delete();

        return response()->json([
            'message' => 'Category deleted',
        ]);
    }
}
