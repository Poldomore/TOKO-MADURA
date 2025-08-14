import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ArrowLeft, ShoppingCart, Send } from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Navbar from '@/components/Navbar';
import { useToast } from '@/hooks/use-toast';

// 1. Ganti import Supabase dengan Firebase
import { db } from '@/lib/firebase';
import { collection, addDoc, query, where, onSnapshot, orderBy, serverTimestamp } from "firebase/firestore";

// 2. Definisikan tipe data untuk comment dari Firestore
export interface Comment {
  id: string;
  product_id: number;
  user_name: string;
  comment: string;
  rating: number;
  created_at: any; // Firestore timestamp akan di-handle di sini
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);

  const product = products.find(p => p.id === parseInt(id || ''));

  // 3. Ganti useEffect untuk menggunakan onSnapshot dari Firestore
  useEffect(() => {
    if (product) {
      const q = query(
        collection(db, "comments"),
        where("product_id", "==", parseInt(id || '')),
        orderBy("created_at", "desc")
      );

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const commentsData: Comment[] = [];
        querySnapshot.forEach((doc) => {
          commentsData.push({ id: doc.id, ...doc.data() } as Comment);
        });
        setComments(commentsData);
      });

      return () => unsubscribe();
    }
  }, [product, id]);

  // 4. Ganti handleSubmitComment untuk menggunakan addDoc dari Firestore
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !userName.trim()) {
      toast({
        title: "Error",
        description: "Nama dan komentar harus diisi",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "comments"), {
        product_id: parseInt(id || ''),
        user_name: userName,
        comment: newComment,
        rating: rating,
        created_at: serverTimestamp()
      });

      setNewComment('');
      setUserName('');
      setRating(5);
      toast({
        title: "Berhasil",
        description: "Komentar berhasil ditambahkan"
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Error",
        description: "Gagal menambahkan komentar",
        variant: "destructive"
      });
    }
    setLoading(false);
  };

  // 5. Buat fungsi untuk format tanggal dari Firestore
  const formatFirebaseDate = (timestamp: any) => {
    if (!timestamp || !timestamp.toDate) return 'Baru saja';
    const date = timestamp.toDate();
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // --- Sisa kode render komponen (tidak ada perubahan signifikan) ---

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Produk tidak ditemukan</h1>
            <Button onClick={() => navigate('/main')}>
              Kembali ke Beranda
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    if (price === 0) return 'GRATIS';
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Berhasil ditambahkan",
      description: `${product.name} telah ditambahkan ke keranjang`,
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'fill-warning text-warning' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              {product.name}
            </h1>

            <div className="flex items-center mb-4">
              <div className="flex items-center mr-4">
                <Star className="h-5 w-5 fill-warning text-warning mr-1" />
                <span className="font-medium">{product.rating}</span>
              </div>
              <span className="text-muted-foreground">
                Terjual {product.sold}
              </span>
            </div>

            <div className="text-3xl font-bold text-primary mb-6">
              {formatPrice(product.price)}
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">Deskripsi</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="mb-6">
              <span className="inline-block bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>
            </div>

            <Button
              onClick={handleAddToCart}
              className="w-full mb-4"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Masukkan Keranjang
            </Button>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Komentar Pembeli
          </h2>

          <div className="bg-card p-6 rounded-lg shadow-card mb-6">
            <h3 className="font-semibold text-card-foreground mb-4">
              Tulis Komentar
            </h3>
            <form onSubmit={handleSubmitComment} className="space-y-4">
              <div>
                <label htmlFor="userName" className="block text-sm font-medium text-card-foreground mb-2">
                  Nama
                </label>
                <Input
                  id="userName"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Masukkan nama Anda"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Rating
                </label>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= rating ? 'fill-warning text-warning' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="comment" className="block text-sm font-medium text-card-foreground mb-2">
                  Komentar
                </label>
                <Textarea
                  id="comment"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Tulis komentar Anda..."
                  rows={3}
                  required
                />
              </div>

              <Button type="submit" disabled={loading} className="w-full">
                <Send className="h-4 w-4 mr-2" />
                {loading ? 'Mengirim...' : 'Kirim Komentar'}
              </Button>
            </form>
          </div>

          <div className="space-y-6">
            {comments.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Belum ada komentar. Jadilah yang pertama memberikan komentar!
              </p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="bg-card p-6 rounded-lg shadow-card">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-card-foreground">
                        {comment.user_name}
                      </h4>
                      <div className="flex items-center mt-1">
                        {renderStars(comment.rating)}
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatFirebaseDate(comment.created_at)}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {comment.comment}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;