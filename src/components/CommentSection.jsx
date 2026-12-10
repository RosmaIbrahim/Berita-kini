import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const INITIAL_COMMENTS = [
  {
    id: 1,
    author: 'UJANG YUSMEIDI S.P., M.Agr.',
    date: '28 Mar 2024 11:15',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    text: 'Mohon maaf, apakah sertifikatnya sudah tidak dapat diunduh ? Karena saya mau download ada konfirmasi bahwa TOTP aktivasi salah Bagaimana ya solusinya ?',
    replies: [
      {
        id: 101,
        author: 'DINA RIKHA RIYANAWATI, S.Pd',
        date: '28 Mar 2024 11:15',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
        text: 'saya mengunduh sertifikatnya kok juga belumbisa',
      },
    ],
  },
];

export default function CommentSection() {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const item = {
      id: Date.now(),
      author: 'Pengunjung Berita Kini',
      date: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
      text: newComment.trim(),
      replies: [],
    };

    setComments([item, ...comments]);
    setNewComment('');
  };

  const handleAddReply = (commentId) => {
    if (!replyText.trim()) return;
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId
          ? {
              ...c,
              replies: [
                ...c.replies,
                {
                  id: Date.now(),
                  author: 'Pengunjung Berita Kini',
                  date: 'Baru saja',
                  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
                  text: replyText.trim(),
                },
              ],
            }
          : c
      )
    );
    setReplyText('');
    setReplyingTo(null);
  };

  return (
    <section className="mt-12 pt-8 border-t border-gray-100 dark:border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-1 h-6 bg-[#0090FF] rounded-full" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Komentar</h2>
      </div>

      {/* Form Input Komentar */}
      <form onSubmit={handleAddComment} className="flex items-start gap-4 mb-8">
        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"
          alt="User"
          className="w-10 h-10 rounded-lg object-cover shrink-0"
        />
        <div className="flex-1">
          <textarea
            rows={4}
            maxLength={50}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Apa yang ingin anda tanyakan?"
            className="w-full p-3.5 text-sm border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:border-[#0090FF] resize-none"
          />
          <div className="flex items-center justify-between mt-2">
            <button
              type="submit"
              className="px-5 py-2 bg-[#0090FF] hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
            >
              Kirim
            </button>
            <span className="text-xs text-gray-400">{newComment.length}/50</span>
          </div>
        </div>
      </form>

      {/* Daftar Komentar */}
      <div className="divide-y divide-gray-100 dark:divide-slate-800 border-t border-b border-gray-100 dark:border-slate-800">
        {comments.map((comment) => (
          <div key={comment.id} className="py-6">
            <div className="flex items-start gap-3.5">
              <img
                src={comment.avatar}
                alt={comment.author}
                className="w-10 h-10 rounded-lg object-cover shrink-0"
              />
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">
                    {comment.author}
                  </span>
                  <span className="text-gray-300 dark:text-slate-700">•</span>
                  <span className="text-gray-400">{comment.date}</span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                  {comment.text}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setReplyingTo(replyingTo === comment.id ? null : comment.id)
                  }
                  className="text-xs font-semibold text-[#0090FF] hover:underline pt-1 cursor-pointer"
                >
                  Balas
                </button>

                {/* Input Balasan */}
                {replyingTo === comment.id && (
                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Tulis balasan..."
                      className="flex-1 px-3 py-1.5 text-xs border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-lg focus:outline-none focus:border-[#0090FF]"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddReply(comment.id)}
                      className="px-3 py-1.5 bg-[#0090FF] text-white text-xs font-medium rounded-lg cursor-pointer"
                    >
                      Kirim
                    </button>
                  </div>
                )}

                {/* Balasan Komentar */}
                {comment.replies?.map((reply) => (
                  <div key={reply.id} className="flex items-start gap-3 pt-4 pl-2">
                    <img
                      src={reply.avatar}
                      alt={reply.author}
                      className="w-9 h-9 rounded-lg object-cover shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-gray-700 dark:text-gray-200">
                          {reply.author}
                        </span>
                        <span className="text-gray-300 dark:text-slate-700">•</span>
                        <span className="text-gray-400">{reply.date}</span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-200">{reply.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Komentar */}
      <div className="flex items-center justify-between mt-5 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <span>Item per page</span>
          <select
            value={perPage}
            onChange={(e) => setPerPage(Number(e.target.value))}
            className="border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-gray-200 rounded px-2 py-1 text-gray-700"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
          <span>of {comments.length}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-1 hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[#0090FF] font-semibold">{page}</span>
          <button
            onClick={() => setPage((p) => p + 1)}
            className="p-1 hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}